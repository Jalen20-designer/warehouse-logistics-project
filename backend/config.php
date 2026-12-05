<?php
// backend/config.php
// Reads 32-byte (64 hex chars) AES-256-GCM key from environment, falling back to a local dev key.
$keyHex = getenv('ENCRYPTION_KEY_HEX') ?: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855';

if (!defined('ENCRYPTION_KEY')) {
    define('ENCRYPTION_KEY', hex2bin($keyHex));
}

if (!defined('CIPHER_METHOD')) {
    define('CIPHER_METHOD', 'aes-256-gcm');
}
?>
