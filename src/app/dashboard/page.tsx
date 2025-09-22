import { savedProperties, users } from '@/lib/data';
import PropertyCard from '@/components/property-card';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import AiRecommendations from '@/components/dashboard/ai-recommendations';

const user = users[0];

function SavedPropertiesTab() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Saved Properties</CardTitle>
        <CardDescription>
          Here are the properties you've saved for later.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {savedProperties.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <p>You haven't saved any properties yet.</p>
        )}
      </CardContent>
    </Card>
  );
}

function ProfileTab() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>My Profile</CardTitle>
        <CardDescription>Manage your profile information.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center space-x-4">
          <Avatar className="h-20 w-20">
            <AvatarImage src={user.avatarUrl} alt={user.name} data-ai-hint={user.avatarHint} />
            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <Button variant="outline">Change Photo</Button>
        </div>
        <div className="space-y-2">
          <Label htmlFor="name">Full Name</Label>
          <Input id="name" defaultValue={user.name} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <Input id="email" type="email" defaultValue={user.email} />
        </div>
      </CardContent>
      <CardFooter>
        <Button>Save Changes</Button>
      </CardFooter>
    </Card>
  );
}

function RecommendationsTab() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>AI-Powered Recommendations</CardTitle>
        <CardDescription>
          Discover properties tailored to your tastes, based on your browsing history and saved preferences.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <AiRecommendations />
      </CardContent>
    </Card>
  );
}

export default function DashboardPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-headline font-bold mb-8">User Dashboard</h1>
      <Tabs defaultValue="saved" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="saved">Saved Properties</TabsTrigger>
          <TabsTrigger value="profile">My Profile</TabsTrigger>
          <TabsTrigger value="recommendations">AI Recommendations</TabsTrigger>
        </TabsList>
        <TabsContent value="saved" className="mt-6">
          <SavedPropertiesTab />
        </TabsContent>
        <TabsContent value="profile" className="mt-6">
          <ProfileTab />
        </TabsContent>
        <TabsContent value="recommendations" className="mt-6">
          <RecommendationsTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
