import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { BarChart, LineChart, PieChart } from "lucide-react";

export default function AnalyticsPage() {
    return (
        <div className="space-y-6">
            <h1 className="font-headline text-3xl font-bold tracking-tight">Analytics</h1>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                            <BarChart className="w-5 h-5 text-primary" />
                            Daily Sales
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p>A chart showing daily sales will be displayed here.</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                            <PieChart className="w-5 h-5 text-primary" />
                            Most Ordered Items
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p>A chart showing the most popular items will be displayed here.</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                            <LineChart className="w-5 h-5 text-primary" />
                            Table Performance
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p>A chart showing revenue per table will be displayed here.</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
