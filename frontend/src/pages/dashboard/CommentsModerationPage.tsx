import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Check, Trash2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const mockComments = [
  { id: "1", user: "Bad Bot", article: "The Future of AI", content: "Buy cheap crypto here!!", status: "flagged", date: "2023-10-24" },
  { id: "2", user: "Alex Reader", article: "Global Markets Rally", content: "Great analysis on the Q3 numbers.", status: "approved", date: "2023-10-24" },
  { id: "3", user: "Troll99", article: "Global Markets Rally", content: "This author is stupid and doesn't know anything.", status: "flagged", date: "2023-10-23" },
];

export const CommentsModerationPage = () => {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-foreground">Comments Moderation</h1>
        <p className="text-muted-foreground mt-1">Review flagged comments and maintain community guidelines.</p>
      </div>

      <div className="rounded-xl border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead className="w-[300px]">Comment</TableHead>
              <TableHead>Article</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockComments.map((comment) => (
              <TableRow key={comment.id} className={comment.status === 'flagged' ? 'bg-destructive/5' : ''}>
                <TableCell className="font-medium">{comment.user}</TableCell>
                <TableCell className="max-w-[300px] truncate" title={comment.content}>
                  {comment.content}
                </TableCell>
                <TableCell className="text-muted-foreground truncate max-w-[150px]">{comment.article}</TableCell>
                <TableCell>
                  <Badge variant={comment.status === 'flagged' ? 'destructive' : 'default'} className="gap-1">
                    {comment.status === 'flagged' && <AlertCircle className="h-3 w-3" />}
                    {comment.status}
                  </Badge>
                </TableCell>
                <TableCell>{new Date(comment.date).toLocaleDateString()}</TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    {comment.status === 'flagged' && (
                      <Button variant="outline" size="sm" className="h-8 gap-1 text-green-600 hover:text-green-700">
                        <Check className="h-3 w-3" /> Approve
                      </Button>
                    )}
                    <Button variant="ghost" size="sm" className="h-8 gap-1 text-destructive hover:bg-destructive/10">
                      <Trash2 className="h-3 w-3" /> Delete
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};
