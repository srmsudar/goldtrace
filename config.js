const CONTRACT_ADDRESS = "0x928E90235eC28c0A3b872A82b25155E5f0B99909";

const CONTRACT_ABI = [
    {
        "inputs": [
            { "internalType": "string", "name": "_product", "type": "string" },
            { "internalType": "string", "name": "_purity", "type": "string" },
            { "internalType": "uint256", "name": "_weightMg", "type": "uint256" },
            { "internalType": "string", "name": "_originType", "type": "string" },
            { "internalType": "string", "name": "_metadataHash", "type": "string" },
            { "internalType": "uint256[]", "name": "_parentIds", "type": "uint256[]" }
        ],
        "name": "registerGold",
        "outputs": [ { "internalType": "uint256", "name": "", "type": "uint256" } ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [ { "internalType": "uint256", "name": "_id", "type": "uint256" } ],
        "name": "getGoldItem",
        "outputs": [
            { "internalType": "string", "name": "product", "type": "string" },
            { "internalType": "string", "name": "purity", "type": "string" },
            { "internalType": "uint256", "name": "weightMg", "type": "uint256" },
            { "internalType": "string", "name": "originType", "type": "string" },
            { "internalType": "string", "name": "metadataHash", "type": "string" },
            { "internalType": "uint256[]", "name": "parentIds", "type": "uint256[]" },
            { "internalType": "address", "name": "registeredBy", "type": "address" },
            { "internalType": "uint256", "name": "registeredAt", "type": "uint256" }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [ { "internalType": "uint256", "name": "_id", "type": "uint256" } ],
        "name": "remainingWeight",
        "outputs": [ { "internalType": "uint256", "name": "", "type": "uint256" } ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [ { "internalType": "uint256[]", "name": "_ids", "type": "uint256[]" } ],
        "name": "combinedRemainingWeight",
        "outputs": [ { "internalType": "uint256", "name": "", "type": "uint256" } ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [ { "internalType": "uint256", "name": "_id", "type": "uint256" } ],
        "name": "getChildren",
        "outputs": [ { "internalType": "uint256[]", "name": "", "type": "uint256[]" } ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [ { "internalType": "uint256", "name": "", "type": "uint256" } ],
        "name": "consumedWeightMg",
        "outputs": [ { "internalType": "uint256", "name": "", "type": "uint256" } ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "itemCount",
        "outputs": [ { "internalType": "uint256", "name": "", "type": "uint256" } ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "anonymous": false,
        "inputs": [
            { "indexed": true, "internalType": "uint256", "name": "id", "type": "uint256" },
            { "indexed": false, "internalType": "string", "name": "product", "type": "string" },
            { "indexed": false, "internalType": "string", "name": "purity", "type": "string" },
            { "indexed": false, "internalType": "uint256", "name": "weightMg", "type": "uint256" },
            { "indexed": false, "internalType": "string", "name": "originType", "type": "string" },
            { "indexed": false, "internalType": "string", "name": "metadataHash", "type": "string" },
            { "indexed": false, "internalType": "uint256[]", "name": "parentIds", "type": "uint256[]" }
        ],
        "name": "GoldRegistered",
        "type": "event"
    },
    {
        "inputs": [
            { "internalType": "uint256", "name": "requested", "type": "uint256" },
            { "internalType": "uint256", "name": "available", "type": "uint256" }
        ],
        "name": "InsufficientParentWeight",
        "type": "error"
    },
    {
        "inputs": [ { "internalType": "uint256", "name": "parentId", "type": "uint256" } ],
        "name": "InvalidParentId",
        "type": "error"
    },
    {
        "inputs": [],
        "name": "InvalidWeight",
        "type": "error"
    }
];
