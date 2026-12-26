// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;
import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";

import {GoodBuildContext} from "./goodbuild/GoodBuildContext.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

error AlreadySetUp();
error NotForThisWallet();
error CheckTheDetails();
error NotOpenRightNow();
error AlreadyDone();
error NothingToCollect();

abstract contract StudioApp is ReentrancyGuard, GoodBuildContext {
    using SafeERC20 for IERC20;

    IERC20 public immutable gd;
    /// The person this app belongs to: their own wallet, passed in, because GoodBuild's daily contract deploys it.
    address public publisher;
    /// G$ this app holds for people. Never more than its balance.
    uint256 public held;

    event MoneyIn(address indexed from, uint256 amount);
    event MoneyOut(address indexed to, uint256 amount);

    constructor(IERC20 gd_, address publisher_) {
        gd = gd_;
        if (publisher_ != address(0)) _start(publisher_);
    }

    /// Runs only while a pointer to the master is being created: a contract has no code until its creation ends.
    function setUp(address publisher_) external {
        if (address(this).code.length != 0 || publisher_ == address(0)) revert AlreadySetUp();
        _start(publisher_);
    }

    function _start(address publisher_) private {
        publisher = publisher_;
        _begin();
    }

    function _begin() internal virtual {}

    modifier onlyPublisher() {
        if (_msgSender() != publisher) revert NotForThisWallet();
        _;
    }

    function _take(uint256 amount) internal {
        if (amount == 0) revert CheckTheDetails();
        held += amount;
        emit MoneyIn(_msgSender(), amount);
        gd.safeTransferFrom(_msgSender(), address(this), amount);
    }

    function _give(address to, uint256 amount) internal {
        if (amount == 0) return;
        held -= amount;
        emit MoneyOut(to, amount);
        gd.safeTransfer(to, amount);
    }

    function _words(string calldata text) internal pure {
        if (bytes(text).length == 0 || bytes(text).length > 96) revert CheckTheDetails();
    }

    /// Longer writing: a page, a pitch, a message.
    function _long(string calldata text) internal pure {
        if (bytes(text).length == 0 || bytes(text).length > 280) revert CheckTheDetails();
    }

    /// Which records a page holds, newest first: the place after its newest one, and how many it has.
    function _page(uint256 count, uint256 back, uint256 size) internal pure returns (uint256 top, uint256 shown) {
        top = back > count / size ? 0 : count - back * size;
        shown = _min(top, size);
    }

    function _pages(uint256 count, uint256 size) internal pure returns (uint256) { return count == 0 ? 1 : (count + size - 1) / size; }

    function _min(uint256 a, uint256 b) internal pure returns (uint256) {
        return a < b ? a : b;
    }
}

contract AnchorPartnersc525 is StudioApp {
    constructor(IERC20 gd_, address publisher_) StudioApp(gd_, publisher_) {}

    struct Duo { uint256 id; string name; address one; address two; uint256 pot; uint256 spent; uint8 state; address closing; uint256 closingAt; }
    struct Ask { uint256 id; uint256 duo; address by; string what; uint256 amount; uint8 state; }
    struct Look { uint256 time; uint256 pages; uint256 duos; uint256 shared; Duo mine; Ask[] asks; Duo[] open; }

    /// Duo state: 0 looking for a partner, 1 someone asked to join, 2 working, 3 closed. Ask state: 0 waiting, 1 yes, 2 no.
    uint256 public shared;
    Duo[] private duos;
    Ask[] private asks;
    mapping(uint256 => uint256[]) private asksOf;
    mapping(address => uint256) public duoOf;

    function startDuo(string calldata name) external {
        if (duoOf[_msgSender()] != 0) revert AlreadyDone();
        _words(name);
        duos.push(Duo(duos.length + 1, name, _msgSender(), address(0), 0, 0, 0, address(0), 0));
        duoOf[_msgSender()] = duos.length;
    }

    function askToJoin(uint256 id) external {
        if (id == 0 || id > duos.length || duos[id - 1].state != 0) revert NotOpenRightNow();
        if (duoOf[_msgSender()] != 0) revert AlreadyDone();
        duoOf[_msgSender()] = id;
        (duos[id - 1].two, duos[id - 1].state) = (_msgSender(), 1);
    }

    function answerPartner(bool yes) external {
        Duo storage duo = _mine();
        if (duo.one != _msgSender()) revert NotForThisWallet();
        if (duo.state != 1) revert NotOpenRightNow();
        if (yes) { duo.state = 2; return; }
        duoOf[duo.two] = 0;
        (duo.two, duo.state) = (address(0), 0);
    }

    function addMoney(uint256 amount) external nonReentrant {
        Duo storage duo = _working();
        duo.pot += amount;
        shared += amount;
        _take(amount);
    }

    function askFor(string calldata what, uint256 amount) external {
        Duo storage duo = _working();
        if (amount == 0 || amount > duo.pot) revert CheckTheDetails();
        _words(what);
        asks.push(Ask(asks.length, duo.id, _msgSender(), what, amount, 0));
        asksOf[duo.id].push(asks.length - 1);
    }

    function answerAsk(uint256 id, bool yes) external nonReentrant {
        Duo storage duo = _working();
        if (id >= asks.length || asks[id].duo != duo.id || asks[id].by == _msgSender()) revert NotForThisWallet();
        Ask storage item = asks[id];
        if (item.state != 0) revert AlreadyDone();
        item.state = yes ? 1 : 2;
        if (!yes) return;
        if (item.amount > duo.pot) revert CheckTheDetails();
        duo.pot -= item.amount;
        duo.spent += item.amount;
        _give(item.by, item.amount);
    }

    /// The first call asks. The partner's call, or a second one 30 days later, closes it.
    function closeDuo() external nonReentrant {
        Duo storage duo = _mine();
        if (duo.state < 2) {
            duo.state = duo.one == _msgSender() ? 3 : 0;
            if (duo.state == 3 && duo.two != address(0)) duoOf[duo.two] = 0;
            duo.two = address(0);
            duoOf[_msgSender()] = 0;
            return;
        }
        if (duo.closing == address(0)) { (duo.closing, duo.closingAt) = (_msgSender(), block.timestamp); return; }
        if (duo.closing == _msgSender() && block.timestamp < duo.closingAt + 30 days) revert NotOpenRightNow();
        uint256 pot = duo.pot;
        (duo.pot, duo.state) = (0, 3);
        (duoOf[duo.one], duoOf[duo.two]) = (0, 0);
        _give(duo.one, pot - pot / 2);
        _give(duo.two, pot / 2);
    }

    function keepGoing() external {
        Duo storage duo = _working();
        duo.closing = address(0);
    }

    function _mine() private view returns (Duo storage) {
        if (duoOf[_msgSender()] == 0) revert NotForThisWallet();
        return duos[duoOf[_msgSender()] - 1];
    }

    function _working() private view returns (Duo storage duo) {
        duo = _mine();
        if (duo.state != 2) revert NotOpenRightNow();
    }

    function look(address user, uint256 back) external view returns (Look memory v) {
        v.time = block.timestamp;
        v.duos = duos.length;
        v.shared = shared;
        uint256 mine = duoOf[user];
        if (mine != 0) {
            v.mine = duos[mine - 1];
            uint256[] storage ids = asksOf[mine];
            v.pages = _pages(ids.length, 12);
            (uint256 last, uint256 shown) = _page(ids.length, back, 12);
            v.asks = new Ask[](shown);
            for (uint256 i; i < shown; ++i) v.asks[i] = asks[ids[last - 1 - i]];
            return v;
        }
        v.pages = _pages(duos.length, 40);
        (uint256 top, uint256 some) = _page(duos.length, back, 40);
        uint256 size;
        for (uint256 i = top - some; i < top; ++i) if (duos[i].state == 0) ++size;
        v.open = new Duo[](size);
        for (uint256 i = top - some; i < top; ++i) if (duos[i].state == 0) v.open[--size] = duos[i];
    }
}
