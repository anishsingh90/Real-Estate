'use client';

import { useState } from 'react';
import { Wand2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  recommendPropertiesBasedOnPreferences,
  RecommendPropertiesInput,
} from '@/ai/flows/recommend-properties-based-on-preferences';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

// Mock data for user preferences and history
const mockInput: RecommendPropertiesInput = {
  browsingHistory: 'User has viewed several 3-bedroom houses in Springfield, a 2-bedroom luxury apartment in Capital City, and a modern beachfront condo.',
  savedPreferences: 'User has saved a modern family home with a pool, a downtown apartment with city views, and a chic urban loft. The user seems to prefer modern aesthetics and properties with 2-4 bedrooms.',
};

export default function AiRecommendations() {
  const [recommendations, setRecommendations] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGetRecommendations = async () => {
    setIsLoading(true);
    setError(null);
    setRecommendations(null);
    try {
      const result = await recommendPropertiesBasedOnPreferences(mockInput);
      setRecommendations(result.recommendedProperties);
    } catch (e) {
      setError('Failed to get recommendations. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <Button size="lg" onClick={handleGetRecommendations} disabled={isLoading}>
          <Wand2 className="mr-2 h-5 w-5" />
          {isLoading ? 'Generating...' : 'Get Personalized Recommendations'}
        </Button>
      </div>

      {isLoading && (
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-1/2" />
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </CardContent>
        </Card>
      )}

      {error && (
        <Card className="border-destructive">
          <CardHeader>
            <CardTitle className="text-destructive">Error</CardTitle>
          </CardHeader>
          <CardContent>
            <p>{error}</p>
          </CardContent>
        </Card>
      )}

      {recommendations && (
        <Card className="bg-primary/5">
          <CardHeader>
            <CardTitle className="text-primary flex items-center">
              <Wand2 className="mr-2 h-5 w-5" />
              Here are your recommendations:
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="whitespace-pre-wrap">{recommendations}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
