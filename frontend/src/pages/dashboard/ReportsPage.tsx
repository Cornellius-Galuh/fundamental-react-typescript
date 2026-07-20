import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const mockReports = [
  { id: "1", type: "Article", target: "How to Hack WiFi", reporter: "Alex Reader", reason: "Violates terms of service", status: "pending", date: "2023-10-25" },
  { id: "2", type: "Comment", target: "Buy crypto now!", reporter: "System", reason: "Spam detected", status: "resolved", date: "2023-10-24" },
];

export const ReportsPage = () => {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-foreground">Report Management</h1>
        <p className="text-muted-foreground mt-1">Handle user reports regarding content violation.</p>
      </div>

      <div className="rounded-xl border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Type</TableHead>
              <TableHead>Target</TableHead>
              <TableHead>Reporter</TableHead>
              <TableHead>Reason</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockReports.map((report) => (
              <TableRow key={report.id}>
                <TableCell className="font-medium">{report.type}</TableCell>
                <TableCell>{report.target}</TableCell>
                <TableCell className="text-muted-foreground">{report.reporter}</TableCell>
                <TableCell>{report.reason}</TableCell>
                <TableCell>
                  <Badge variant={report.status === 'pending' ? 'outline' : 'secondary'}>
                    {report.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <button className="text-sm text-primary hover:underline">Review</button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};
