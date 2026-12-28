// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @title CertChainRegistry
/// @notice Stores only cryptographic hashes of academic certificates.
/// @dev No student names, emails, grades, or documents are stored on-chain.
///      The hash is keccak256 of the canonical certificate JSON produced by
///      lib/cert-utils.ts in the frontend.
contract CertChainRegistry {
    struct Certificate {
        address issuer;
        uint64 issuedAt;
        bool revoked;
        bool exists;
    }

    address public owner;
    mapping(address => bool) public isIssuer;
    mapping(bytes32 => Certificate) private _certificates;

    event IssuerUpdated(address indexed issuer, bool authorized);
    event CertificateIssued(bytes32 indexed certHash, address indexed issuer, uint64 issuedAt);
    event CertificateRevoked(bytes32 indexed certHash, address indexed revokedBy);

    error NotOwner();
    error NotIssuer();
    error ZeroHash();
    error AlreadyIssued(bytes32 certHash);
    error NotFound(bytes32 certHash);
    error AlreadyRevoked(bytes32 certHash);
    error NotCertificateIssuer();

    modifier onlyOwner() {
        if (msg.sender != owner) revert NotOwner();
        _;
    }

    constructor() {
        owner = msg.sender;
        isIssuer[msg.sender] = true;
        emit IssuerUpdated(msg.sender, true);
    }

    /// @notice Authorize or deauthorize an institution wallet. Owner only.
    function setIssuer(address issuer, bool authorized) external onlyOwner {
        isIssuer[issuer] = authorized;
        emit IssuerUpdated(issuer, authorized);
    }

    /// @notice Register a certificate hash. Authorized issuers only, once per hash.
    function issue(bytes32 certHash) external {
        if (!isIssuer[msg.sender]) revert NotIssuer();
        if (certHash == bytes32(0)) revert ZeroHash();
        if (_certificates[certHash].exists) revert AlreadyIssued(certHash);
        uint64 issuedAt = uint64(block.timestamp);
        _certificates[certHash] = Certificate({
            issuer: msg.sender,
            issuedAt: issuedAt,
            revoked: false,
            exists: true
        });
        emit CertificateIssued(certHash, msg.sender, issuedAt);
    }

    /// @notice Revoke a certificate. Only its issuer or the contract owner.
    function revoke(bytes32 certHash) external {
        Certificate storage cert = _certificates[certHash];
        if (!cert.exists) revert NotFound(certHash);
        if (msg.sender != cert.issuer && msg.sender != owner) revert NotCertificateIssuer();
        if (cert.revoked) revert AlreadyRevoked(certHash);
        cert.revoked = true;
        emit CertificateRevoked(certHash, msg.sender);
    }

    /// @notice Public verification. `valid` is true only if issued and not revoked.
    function verify(bytes32 certHash)
        external
        view
        returns (bool valid, bool revoked, address issuer, uint64 issuedAt)
    {
        Certificate storage cert = _certificates[certHash];
        if (!cert.exists) return (false, false, address(0), 0);
        return (!cert.revoked, cert.revoked, cert.issuer, cert.issuedAt);
    }
}
