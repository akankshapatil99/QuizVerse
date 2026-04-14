// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract QVTToken is ERC20, Ownable {
    mapping(address => uint256) public userRewards;
    mapping(address => mapping(string => bool)) public quizCompleted;

    event QuizReward(address indexed user, uint256 amount, string quizId);
    event BonusReward(address indexed user, uint256 amount, string reason);

    constructor() 
        ERC20("QuizVerse Token", "QVT") 
        Ownable(msg.sender) 
    {
        _mint(msg.sender, 1000000 * 10**decimals());
    }

    function rewardQuizCompletion(address user, uint256 amount, string memory quizId) 
        public onlyOwner 
    {
        require(user != address(0), "Invalid user address");
        require(amount > 0, "Amount must be greater than 0");
        require(!quizCompleted[user][quizId], "Quiz already completed");

        quizCompleted[user][quizId] = true;
        userRewards[user] += amount;

        _mint(user, amount);

        emit QuizReward(user, amount, quizId);
    }

    function giveBonusReward(address user, uint256 amount, string memory reason) 
        public onlyOwner 
    {
        require(user != address(0), "Invalid user address");
        require(amount > 0, "Amount must be greater than 0");

        userRewards[user] += amount;

        _mint(user, amount);

        emit BonusReward(user, amount, reason);
    }

    function getUserRewards(address user) public view returns (uint256) {
        return userRewards[user];
    }

    function hasCompletedQuiz(address user, string memory quizId) public view returns (bool) {
        return quizCompleted[user][quizId];
    }

    function burn(uint256 amount) public {
        _burn(msg.sender, amount);
    }
}
