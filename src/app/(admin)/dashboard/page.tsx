import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DashboardPage() {
    return (
        <div className="flex min-h-screen flex-col bg-secondary">
            <div className="flex-1 p-8">
                <h1 className="text-3xl font-bold font-headline text-foreground mb-8">
                    Admin Dashboard
                </h1>
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    <Card>
                        <CardHeader>
                            <CardTitle>Recent Inquiries</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">No new inquiries.</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Site Analytics</CardTitle>
                        </CardHeader>
                        <CardContent>
                             <p className="text-muted-foreground">Analytics data coming soon.</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Quick Actions</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">More actions will be available here.</p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
