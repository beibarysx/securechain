import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";

export default function SecureChainApp() {
  const [balance, setBalance] = useState(2.548);
  const [amount, setAmount] = useState("");
  const [address, setAddress] = useState("");

  const handleSend = () => {
    if (!amount || !address) return;
    const value = parseFloat(amount);
    if (value > balance) {
      alert("Insufficient balance");
      return;
    }
    setBalance((prev) => prev - value);
    setAmount("");
    setAddress("");
    alert("Transaction sent successfully!");
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold"
        >
          SecureChain Wallet
        </motion.h1>

        <Card className="bg-gray-900 rounded-2xl shadow-xl">
          <CardContent className="p-6">
            <h2 className="text-xl mb-2">Current Balance</h2>
            <p className="text-3xl font-semibold">{balance.toFixed(3)} ETH</p>
          </CardContent>
        </Card>

        <Card className="bg-gray-900 rounded-2xl shadow-xl">
          <CardContent className="p-6 space-y-4">
            <h2 className="text-xl">Send Crypto</h2>

            <Input
              placeholder="Recipient Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="bg-gray-800"
            />

            <Input
              placeholder="Amount (ETH)"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="bg-gray-800"
            />

            <Button onClick={handleSend} className="w-full rounded-2xl">
              Send Transaction
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-gray-900 rounded-2xl shadow-xl">
          <CardContent className="p-6">
            <h2 className="text-xl mb-4">Recent Transactions</h2>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>+1.200 ETH – Received</li>
              <li>-0.350 ETH – Sent</li>
              <li>+0.500 ETH – Received</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
