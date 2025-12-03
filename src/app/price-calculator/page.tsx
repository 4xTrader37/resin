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
import { Input } from '@/components/ui/input';
import Link from 'next/link';

type PriceCalculation = {
  materialCost: number;
  shippingCost: number;
  packingCost: number;
  adCost: number;
  timeConsumed: number;
  profit: number;
  totalPrice: number;
  orderType: 'Online' | 'Offline';
};

export default function PriceCalculatorPage() {
  const [orderType, setOrderType] = useState<'Online' | 'Offline'>('Online');
  const [materialCost, setMaterialCost] = useState(0);
  const [shippingCost, setShippingCost] = useState(0);
  const [packingCost, setPackingCost] = useState(0);
  const [adCost, setAdCost] = useState(0);
  const [timeConsumed, setTimeConsumed] = useState(0);
  const [calculation, setCalculation] = useState<PriceCalculation | null>(
    null
  );

  const handleCalculate = () => {
    const profit = timeConsumed * 200;
    let totalPrice = 0;

    if (orderType === 'Online') {
      totalPrice =
        materialCost + shippingCost + packingCost + adCost + profit;
    } else {
      totalPrice = materialCost + packingCost + profit;
    }

    setCalculation({
      materialCost,
      shippingCost: orderType === 'Online' ? shippingCost : 0,
      packingCost,
      adCost: orderType === 'Online' ? adCost : 0,
      timeConsumed,
      profit,
      totalPrice,
      orderType,
    });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <main className="w-full max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-2">Creation Vista</h1>
        <p className="text-center text-muted-foreground mb-8">
          Project Price Calculator
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Price Calculator</CardTitle>
              <CardDescription>
                Enter project details to calculate the final price.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="order-type-select">Order Type</Label>
                <Select
                  onValueChange={(value: 'Online' | 'Offline') =>
                    setOrderType(value)
                  }
                  value={orderType}
                >
                  <SelectTrigger id="order-type-select">
                    <SelectValue placeholder="Select order type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Online">Online</SelectItem>
                    <SelectItem value="Offline">Offline</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="material-cost">Material Cost (PKR)</Label>
                <Input
                  id="material-cost"
                  type="number"
                  value={materialCost || ''}
                  onChange={(e) => setMaterialCost(parseFloat(e.target.value) || 0)}
                />
              </div>
              {orderType === 'Online' && (
                <div className="space-y-2">
                  <Label htmlFor="shipping-cost">Shipping Cost (PKR)</Label>
                  <Input
                    id="shipping-cost"
                    type="number"
                    value={shippingCost || ''}
                    onChange={(e) =>
                      setShippingCost(parseFloat(e.target.value) || 0)
                    }
                  />
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="packing-cost">Packing Material Cost (PKR)</Label>
                <Input
                  id="packing-cost"
                  type="number"
                  value={packingCost || ''}
                  onChange={(e) => setPackingCost(parseFloat(e.target.value) || 0)}
                />
              </div>
              {orderType === 'Online' && (
                <div className="space-y-2">
                  <Label htmlFor="ad-cost">Ad Cost (TikTok or Meta)</Label>
                  <Input
                    id="ad-cost"
                    type="number"
                    value={adCost || ''}
                    onChange={(e) => setAdCost(parseFloat(e.target.value) || 0)}
                  />
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="time-consumed">Time Consumed (hours)</Label>
                <Input
                  id="time-consumed"
                  type="number"
                  value={timeConsumed || ''}
                  onChange={(e) =>
                    setTimeConsumed(parseFloat(e.target.value) || 0)
                  }
                />
              </div>
            </CardContent>
            <CardFooter className="flex-col items-start gap-4">
              <Button onClick={handleCalculate} className="w-full">
                Calculate Price
              </Button>
               <Button variant="outline" className="w-full" asChild>
                <Link href="/">Go to Resin Calculator</Link>
              </Button>
            </CardFooter>
          </Card>

          {calculation && (
            <Card>
              <CardHeader>
                <CardTitle>Price Summary ({calculation.orderType})</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Material Cost:</span>
                  <strong>{calculation.materialCost.toFixed(2)} PKR</strong>
                </div>
                 {calculation.orderType === 'Online' && (
                <div className="flex justify-between">
                  <span>Shipping Cost:</span>
                  <strong>{calculation.shippingCost.toFixed(2)} PKR</strong>
                </div>
                 )}
                <div className="flex justify-between">
                  <span>Packing Cost:</span>
                  <strong>{calculation.packingCost.toFixed(2)} PKR</strong>
                </div>
                {calculation.orderType === 'Online' && (
                  <div className="flex justify-between">
                    <span>Ad Cost:</span>
                    <strong>{calculation.adCost.toFixed(2)} PKR</strong>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Time Consumed:</span>
                  <strong>{calculation.timeConsumed} hours</strong>
                </div>
                <div className="flex justify-between">
                  <span>Profit:</span>
                  <strong>{calculation.profit.toFixed(2)} PKR</strong>
                </div>
                <div className="flex justify-between font-bold text-base mt-4 pt-4 border-t">
                  <span>Final Total Project Price:</span>
                  <strong>{calculation.totalPrice.toFixed(2)} PKR</strong>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}
