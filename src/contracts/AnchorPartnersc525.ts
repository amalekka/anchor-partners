// Platform-owned: written by GoodBuild from the compiled contract. Don't edit by hand.
import type { Address } from "viem";

export const AnchorPartnersc525Abi = [
  {
    "inputs": [
      {
        "internalType": "contract IERC20",
        "name": "gd_",
        "type": "address"
      },
      {
        "internalType": "address",
        "name": "publisher_",
        "type": "address"
      }
    ],
    "stateMutability": "nonpayable",
    "type": "constructor"
  },
  {
    "inputs": [],
    "name": "AlreadyDone",
    "type": "error"
  },
  {
    "inputs": [],
    "name": "AlreadySetUp",
    "type": "error"
  },
  {
    "inputs": [],
    "name": "CheckTheDetails",
    "type": "error"
  },
  {
    "inputs": [],
    "name": "NotForThisWallet",
    "type": "error"
  },
  {
    "inputs": [],
    "name": "NotOpenRightNow",
    "type": "error"
  },
  {
    "inputs": [],
    "name": "ReentrancyGuardReentrantCall",
    "type": "error"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "token",
        "type": "address"
      }
    ],
    "name": "SafeERC20FailedOperation",
    "type": "error"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "address",
        "name": "from",
        "type": "address"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "amount",
        "type": "uint256"
      }
    ],
    "name": "MoneyIn",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "address",
        "name": "to",
        "type": "address"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "amount",
        "type": "uint256"
      }
    ],
    "name": "MoneyOut",
    "type": "event"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "amount",
        "type": "uint256"
      }
    ],
    "name": "addMoney",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "id",
        "type": "uint256"
      },
      {
        "internalType": "bool",
        "name": "yes",
        "type": "bool"
      }
    ],
    "name": "answerAsk",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "bool",
        "name": "yes",
        "type": "bool"
      }
    ],
    "name": "answerPartner",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "string",
        "name": "what",
        "type": "string"
      },
      {
        "internalType": "uint256",
        "name": "amount",
        "type": "uint256"
      }
    ],
    "name": "askFor",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "id",
        "type": "uint256"
      }
    ],
    "name": "askToJoin",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "closeDuo",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "",
        "type": "address"
      }
    ],
    "name": "duoOf",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "gd",
    "outputs": [
      {
        "internalType": "contract IERC20",
        "name": "",
        "type": "address"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "goodBuildTap",
    "outputs": [
      {
        "internalType": "address",
        "name": "",
        "type": "address"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "held",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "forwarder",
        "type": "address"
      }
    ],
    "name": "isTrustedForwarder",
    "outputs": [
      {
        "internalType": "bool",
        "name": "",
        "type": "bool"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "keepGoing",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "user",
        "type": "address"
      },
      {
        "internalType": "uint256",
        "name": "back",
        "type": "uint256"
      }
    ],
    "name": "look",
    "outputs": [
      {
        "components": [
          {
            "internalType": "uint256",
            "name": "time",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "pages",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "duos",
            "type": "uint256"
          },
          {
            "internalType": "uint256",
            "name": "shared",
            "type": "uint256"
          },
          {
            "components": [
              {
                "internalType": "uint256",
                "name": "id",
                "type": "uint256"
              },
              {
                "internalType": "string",
                "name": "name",
                "type": "string"
              },
              {
                "internalType": "address",
                "name": "one",
                "type": "address"
              },
              {
                "internalType": "address",
                "name": "two",
                "type": "address"
              },
              {
                "internalType": "uint256",
                "name": "pot",
                "type": "uint256"
              },
              {
                "internalType": "uint256",
                "name": "spent",
                "type": "uint256"
              },
              {
                "internalType": "uint8",
                "name": "state",
                "type": "uint8"
              },
              {
                "internalType": "address",
                "name": "closing",
                "type": "address"
              },
              {
                "internalType": "uint256",
                "name": "closingAt",
                "type": "uint256"
              }
            ],
            "internalType": "struct AnchorPartnersc525.Duo",
            "name": "mine",
            "type": "tuple"
          },
          {
            "components": [
              {
                "internalType": "uint256",
                "name": "id",
                "type": "uint256"
              },
              {
                "internalType": "uint256",
                "name": "duo",
                "type": "uint256"
              },
              {
                "internalType": "address",
                "name": "by",
                "type": "address"
              },
              {
                "internalType": "string",
                "name": "what",
                "type": "string"
              },
              {
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
              },
              {
                "internalType": "uint8",
                "name": "state",
                "type": "uint8"
              }
            ],
            "internalType": "struct AnchorPartnersc525.Ask[]",
            "name": "asks",
            "type": "tuple[]"
          },
          {
            "components": [
              {
                "internalType": "uint256",
                "name": "id",
                "type": "uint256"
              },
              {
                "internalType": "string",
                "name": "name",
                "type": "string"
              },
              {
                "internalType": "address",
                "name": "one",
                "type": "address"
              },
              {
                "internalType": "address",
                "name": "two",
                "type": "address"
              },
              {
                "internalType": "uint256",
                "name": "pot",
                "type": "uint256"
              },
              {
                "internalType": "uint256",
                "name": "spent",
                "type": "uint256"
              },
              {
                "internalType": "uint8",
                "name": "state",
                "type": "uint8"
              },
              {
                "internalType": "address",
                "name": "closing",
                "type": "address"
              },
              {
                "internalType": "uint256",
                "name": "closingAt",
                "type": "uint256"
              }
            ],
            "internalType": "struct AnchorPartnersc525.Duo[]",
            "name": "open",
            "type": "tuple[]"
          }
        ],
        "internalType": "struct AnchorPartnersc525.Look",
        "name": "v",
        "type": "tuple"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "publisher",
    "outputs": [
      {
        "internalType": "address",
        "name": "",
        "type": "address"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "publisher_",
        "type": "address"
      }
    ],
    "name": "setUp",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "shared",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "string",
        "name": "name",
        "type": "string"
      }
    ],
    "name": "startDuo",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  }
] as const;

/** Deployed addresses by chain id. Empty until you deploy. */
export const AnchorPartnersc525Address: Partial<Record<number, Address>> = {
  "42220": "0x13e0d893c039752a9d62124383b47e4681ac5344"
};
