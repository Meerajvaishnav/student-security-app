const crypto = require("crypto");

/*
  Generate RSA key pair ONCE when server starts
  Used for signing and verifying Academic Records
*/
const keyPair = crypto.generateKeyPairSync("rsa", {
  modulusLength: 2048,
  publicKeyEncoding: {
    type: "pkcs1",
    format: "pem"
  },
  privateKeyEncoding: {
    type: "pkcs1",
    format: "pem"
  }
});

/*
  SIGN ACADEMIC DATA
  Used by Teacher/Admin to digitally sign marks, grades, attendance etc.
  Uses SHA-256 + RSA
*/
function signData(data) {
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(JSON.stringify(data));
  signer.end();

  return signer.sign(keyPair.privateKey, "hex");
}

/*
  VERIFY SIGNATURE
  Used to ensure Academic Record integrity and authenticity
*/
function verifySignature(data, signature) {
  const verifier = crypto.createVerify("RSA-SHA256");
  verifier.update(JSON.stringify(data));
  verifier.end();

  return verifier.verify(keyPair.publicKey, signature, "hex");
}

module.exports = {
  signData,
  verifySignature
};
