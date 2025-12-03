'use client';

import { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { alphabetVolumes } from '@/lib/data';
import Link from 'next/link';

type Calculation = {
  totalVolume: number;
  partA: number;
  partB: number;
  weight: number;
  recommendedMixture: number;
};

export default function ResinCalculatorPage() {
  const [selectedLetter, setSelectedLetter] = useState<string>('');
  const [calculation, setCalculation] = useState<Calculation | null>(null);

  useEffect(() => {
    if (selectedLetter) {
      handleCalculate(selectedLetter.toUpperCase());
    } else {
      setCalculation(null);
    }
  }, [selectedLetter]);

  const handleCalculate = (letter: string) => {
    const letterData = alphabetVolumes.find((item) => item.letter === letter);
    if (letterData) {
      const totalVolume = letterData.volume;
      const partA = totalVolume * 0.75;
      const partB = totalVolume * 0.25;
      const weight = totalVolume * 1.1;
      const recommendedMixture = totalVolume * 1.1;

      setCalculation({
        totalVolume,
        partA,
        partB,
        weight,
        recommendedMixture,
      });
    } else {
      setCalculation(null);
    }
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.toUpperCase();
    setSelectedLetter(value);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <main className="w-full max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-2">Creation Vista</h1>
        <p className="text-center text-muted-foreground mb-8">
          Alphabet Resin Calculator
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Resin Calculator</CardTitle>
              <CardDescription>
                Enter a letter to calculate resin requirements.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="alphabet-input">Alphabet Letter</Label>
                <Input
                  id="alphabet-input"
                  type="text"
                  maxLength={1}
                  value={selectedLetter}
                  onChange={handleInputChange}
                  placeholder="Type a letter (e.g., A)"
                  className="text-center text-lg h-12"
                />
              </div>
            </CardContent>
            <CardFooter className="flex-col items-start gap-4">
              <Button variant="outline" className="w-full" asChild>
                <Link href="/price-calculator">Go to Price Calculator</Link>
              </Button>
            </CardFooter>
          </Card>

          {calculation && selectedLetter && (
            <Card>
              <CardHeader>
                <CardTitle>Calculation Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Selected Alphabet:</span>
                  <strong>{selectedLetter.toUpperCase()}</strong>
                </div>
                <div className="flex justify-between">
                  <span>Total Resin Volume:</span>
                  <strong>{calculation.totalVolume.toFixed(2)} ml</strong>
                </div>
                <div className="flex justify-between">
                  <span>Part A (Resin):</span>
                  <strong>{calculation.partA.toFixed(2)} ml</strong>
                </div>
                <div className="flex justify-between">
                  <span>Part B (Hardener):</span>
                  <strong>{calculation.partB.toFixed(2)} ml</strong>
                </div>
                <div className="flex justify-between">
                  <span>Total Weight:</span>
                  <strong>{calculation.weight.toFixed(2)} g</strong>
                </div>
                <div className="flex justify-between font-bold text-base mt-2 pt-2 border-t">
                  <span>Recommended Mixture (+10%):</span>
                  <strong>{calculation.recommendedMixture.toFixed(2)} ml</strong>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}
