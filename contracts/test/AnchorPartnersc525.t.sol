// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Test, Actor} from "@goodbuild/Test.sol";
import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";

interface PaymentObserver { function onFixturePayment() external; }

contract CallbackDollar is ERC20 {
    PaymentObserver private observer;
    uint256 public callbacks;

    constructor() ERC20("Test Dollar", "TEST") {}
    function mint(address to, uint256 amount) external { _mint(to, amount); }
    function observe(PaymentObserver next) external { observer = next; }

    function _update(address from, address to, uint256 amount) internal override {
        super._update(from, to, amount);
        PaymentObserver next = observer;
        if (address(next) != address(0)) {
            delete observer;
            ++callbacks;
            next.onFixturePayment();
        }
    }
}

import {AnchorPartnersc525} from "../AnchorPartnersc525.sol";

contract AnchorPartnersc525Test is Test, PaymentObserver {
    CallbackDollar private gd;
    AnchorPartnersc525 private app;
    Actor private guest;
    Actor private another;
    bool private nestedBlocked;

    function setUp() public {
        gd = new CallbackDollar();
        app = new AnchorPartnersc525(gd, address(this));
        guest = newActor();
        another = newActor();
        gd.mint(address(this), 10000 ether);
        gd.mint(address(guest), 10000 ether);
        gd.approve(address(app), 10000 ether);
        app.startDuo("Braids");
        guest.exec(address(app), abi.encodeCall(app.askToJoin, (1)));
        app.answerPartner(true);
    }

    function testExploitUnauthorizedCall() public {
        app.addMoney(100 ether);
        app.askFor("Combs", 100 ether);
        expectRevert(another, address(app), abi.encodeCall(app.answerAsk, (0, true)), "a stranger cannot approve");
        try app.answerAsk(0, true) { assertTrue(false, "nobody approves their own ask"); } catch {}
        assertEq(app.held(), 100 ether, "the pot stays shut");
    }

    function testExploitReentrancy() public {
        gd.observe(this);
        app.addMoney(100 ether);
        assertEq(gd.callbacks(), 1, "ERC20 observer ran during payment");
        assertTrue(nestedBlocked, "the nested operation was blocked");
        assertEq(app.shared(), 100 ether, "added once");
    }

    function onFixturePayment() external {
        require(msg.sender == address(gd));
        try app.addMoney(100 ether) {} catch { nestedBlocked = true; }
    }

    function testOwnerIsTheWalletPassedIn() public {
        assertEq(app.publisher(), address(this), "the wallet passed in is the publisher");
    }

    
}
