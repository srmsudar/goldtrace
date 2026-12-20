// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract GoldRegistry {

    struct GoldItem {
        string product;
        string purity;
        uint256 weightMg;
        string originType;
        string metadataHash;
        uint256[] parentIds;
        address registeredBy;
        uint256 registeredAt;
    }

    mapping(uint256 => GoldItem) private items;

    mapping(uint256 => uint256) public consumedWeightMg;

    mapping(uint256 => uint256[]) private childrenOf;

    uint256 public itemCount;

    event GoldRegistered(
        uint256 indexed id,
        string product,
        string purity,
        uint256 weightMg,
        string originType,
        string metadataHash,
        uint256[] parentIds
    );

    error InvalidWeight();
    error InvalidParentId(uint256 parentId);
    error InsufficientParentWeight(uint256 requested, uint256 available);

    function registerGold(
        string memory _product,
        string memory _purity,
        uint256 _weightMg,
        string memory _originType,
        string memory _metadataHash,
        uint256[] memory _parentIds
    ) public returns (uint256) {
        if (_weightMg == 0) revert InvalidWeight();

        if (_parentIds.length > 0) {
            for (uint256 i = 0; i < _parentIds.length; i++) {
                uint256 pId = _parentIds[i];
                if (pId == 0 || pId > itemCount) revert InvalidParentId(pId);
            }

            uint256 stillNeeded = _weightMg;
            for (uint256 i = 0; i < _parentIds.length && stillNeeded > 0; i++) {
                uint256 pId = _parentIds[i];
                uint256 parentWeight = items[pId].weightMg;
                uint256 already = consumedWeightMg[pId];
                uint256 available = parentWeight > already ? parentWeight - already : 0;
                uint256 take = available < stillNeeded ? available : stillNeeded;
                if (take > 0) {
                    consumedWeightMg[pId] = already + take;
                    stillNeeded -= take;
                }
            }

            if (stillNeeded > 0) {
                uint256 totalAvailable = _weightMg - stillNeeded;
                revert InsufficientParentWeight(_weightMg, totalAvailable);
            }
        }

        itemCount++;
        items[itemCount] = GoldItem({
            product: _product,
            purity: _purity,
            weightMg: _weightMg,
            originType: _originType,
            metadataHash: _metadataHash,
            parentIds: _parentIds,
            registeredBy: msg.sender,
            registeredAt: block.timestamp
        });

        for (uint256 i = 0; i < _parentIds.length; i++) {
            childrenOf[_parentIds[i]].push(itemCount);
        }

        emit GoldRegistered(itemCount, _product, _purity, _weightMg, _originType, _metadataHash, _parentIds);
        return itemCount;
    }

    function getGoldItem(uint256 _id) public view returns (
        string memory product,
        string memory purity,
        uint256 weightMg,
        string memory originType,
        string memory metadataHash,
        uint256[] memory parentIds,
        address registeredBy,
        uint256 registeredAt
    ) {
        require(_id > 0 && _id <= itemCount, "Invalid item ID");
        GoldItem storage item = items[_id];
        return (
            item.product,
            item.purity,
            item.weightMg,
            item.originType,
            item.metadataHash,
            item.parentIds,
            item.registeredBy,
            item.registeredAt
        );
    }

    function remainingWeight(uint256 _id) public view returns (uint256) {
        require(_id > 0 && _id <= itemCount, "Invalid item ID");
        uint256 total = items[_id].weightMg;
        uint256 used = consumedWeightMg[_id];
        return total > used ? total - used : 0;
    }

    function combinedRemainingWeight(uint256[] memory _ids) public view returns (uint256) {
        uint256 total = 0;
        for (uint256 i = 0; i < _ids.length; i++) {
            total += remainingWeight(_ids[i]);
        }
        return total;
    }

    function getChildren(uint256 _id) public view returns (uint256[] memory) {
        return childrenOf[_id];
    }
}
