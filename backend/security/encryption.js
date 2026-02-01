const crypto = require("crypto");

// AES configuration
const algorithm = "aes-256-cbc";

// Secret key 
const secretKey = crypto
  .createHash("sha256")
  .update("student-management-secret-key")   
  .digest("base64")
  .substring(0, 32);

// Encrypt function
function encrypt(text) {
  const iv = crypto.randomBytes(16); // Initialization Vector
  const cipher = crypto.createCipheriv(algorithm, Buffer.from(secretKey), iv);

  let encrypted = cipher.update(text, "utf8", "hex");
  encrypted += cipher.final("hex");

  return {
    iv: iv.toString("hex"),
    content: encrypted
  };
}

// Decrypt function
function decrypt(encryptedData) {
  const iv = Buffer.from(encryptedData.iv, "hex");
  const encryptedText = Buffer.from(encryptedData.content, "hex");

  const decipher = crypto.createDecipheriv(
    algorithm,
    Buffer.from(secretKey),
    iv
  );

  let decrypted = decipher.update(encryptedText, "hex", "utf8");
  decrypted += decipher.final("utf8");

  return decrypted;
}

module.exports = { encrypt, decrypt };
