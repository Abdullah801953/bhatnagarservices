"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, FileText } from "lucide-react";
import { useState } from "react";

export default function ClaimsTracker() {
  const [claimId, setClaimId] = useState("");

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 max-w-4xl">
        <Card className="border-0 shadow-lg bg-white">
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <FileText className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Track Your Claim Status
              </h2>
              <p className="text-gray-600">
                Enter your claim reference number to check current status
              </p>
            </div>

            <div className="max-w-md mx-auto">
              <div className="flex gap-4">
                <input
                  type="text"
                  value={claimId}
                  onChange={(e) => setClaimId(e.target.value)}
                  placeholder="Enter Claim Reference Number"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <Button className="bg-blue-600 hover:bg-blue-700 px-6">
                  <Search className="w-5 h-5 mr-2" />
                  Track
                </Button>
              </div>
              
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-700 text-center">
                  Don't have your claim number? Call our helpline: +91 93501 35876
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}