'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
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

  const handleCalculate = () => {
    const letterData = alphabetVolumes.find(
      (item) => item.letter === selectedLetter
    );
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
    }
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
                Select a letter to calculate resin requirements.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="alphabet-select">Alphabet Letter</Label>
                <Select
                  onValueChange={setSelectedLetter}
                  value={selectedLetter}
                >
                  <SelectTrigger id="alphabet-select">
                    <SelectValue placeholder="Select a letter" />
                  </SelectTrigger>
                  <SelectContent>
                    {alphabetVolumes.map((item) => (
                      <SelectItem key={item.letter} value={item.letter}>
                        {item.letter}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
            <CardFooter className="flex-col items-start gap-4">
              <Button onClick={handleCalculate} className="w-full">
                Calculate
              </Button>
              <Button variant="outline" className="w-full" asChild>
                <Link href="/price-calculator">Go to Price Calculator</Link>
              </Button>
            </CardFooter>
          </Card>

          {calculation && (
            <Card>
              <CardHeader>
                <CardTitle>Calculation Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Selected Alphabet:</span>
                  <strong>{selectedLetter}</strong>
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
