import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

const inquiries = [
    {
        id: "1",
        name: "John Doe",
        email: "john.doe@example.com",
        phone: "+1 234 567 890",
        dates: "2024-08-01 to 2024-08-05",
        guests: 2,
        status: "Pending"
    },
    {
        id: "2",
        name: "Jane Smith",
        email: "jane.smith@example.com",
        phone: "+1 987 654 321",
        dates: "2024-08-10 to 2024-08-12",
        guests: 1,
        status: "Confirmed"
    },
    {
        id: "3",
        name: "Peter Jones",
        email: "peter.jones@example.com",
        phone: "+1 555 555 5555",
        dates: "2024-09-01 to 2024-09-03",
        guests: 3,
        status: "Rejected"
    }
]

export default function InquiriesPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Inquiry Management</CardTitle>
                <CardDescription>
                    View and manage booking inquiries.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Customer</TableHead>
                            <TableHead>Contact</TableHead>
                            <TableHead>Dates</TableHead>
                            <TableHead>Guests</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {inquiries.map((inquiry) => (
                            <TableRow key={inquiry.id}>
                                <TableCell className="font-medium">{inquiry.name}</TableCell>
                                <TableCell>
                                    <div>{inquiry.email}</div>
                                    <div>{inquiry.phone}</div>
                                </TableCell>
                                <TableCell>{inquiry.dates}</TableCell>
                                <TableCell>{inquiry.guests}</TableCell>
                                <TableCell>
                                    <Badge variant={inquiry.status === "Confirmed" ? "default" : inquiry.status === "Rejected" ? "destructive" : "secondary"}>
                                        {inquiry.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right space-x-2">
                                    {inquiry.status === "Pending" && (
                                        <>
                                            <Button variant="outline" size="sm">Confirm</Button>
                                            <Button variant="destructive" size="sm">Reject</Button>
                                        </>
                                    )}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}