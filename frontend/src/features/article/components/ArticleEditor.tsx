import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Save, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const formSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  excerpt: z.string().min(10, "Excerpt must be at least 10 characters"),
  content: z.string().min(50, "Content must be at least 50 characters"),
  category: z.string().min(1, "Category is required"),
});

type FormValues = z.infer<typeof formSchema>;

export const ArticleEditor = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      excerpt: "",
      content: "",
      category: "national",
    },
  });

  const onSubmit = (data: FormValues) => {
    setIsSubmitting(true);
    // Mocking API call
    setTimeout(() => {
      console.log("Form submitted:", data);
      setIsSubmitting(false);
      alert("Article saved successfully as Draft!");
    }, 1500);
  };

  const { formState: { errors } } = form;

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-heading font-bold text-foreground">Write Article</h2>
          <p className="text-muted-foreground mt-1">Create a new compelling story.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" type="button" disabled={isSubmitting}>Cancel</Button>
          <Button variant="default" type="submit" disabled={isSubmitting} className="gap-2">
            <Save className="h-4 w-4" />
            {isSubmitting ? "Saving..." : "Save Draft"}
          </Button>
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">Headline Title</Label>
            <Input 
              id="title" 
              placeholder="e.g. The Future of Technology" 
              className="text-lg font-medium"
              {...form.register("title")} 
            />
            {errors.title && <p className="text-sm text-destructive">{errors.title.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="excerpt">Excerpt / Summary</Label>
            <Textarea 
              id="excerpt" 
              placeholder="A brief summary of the article..." 
              className="resize-none h-24"
              {...form.register("excerpt")} 
            />
            {errors.excerpt && <p className="text-sm text-destructive">{errors.excerpt.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="content">Article Content</Label>
            <Textarea 
              id="content" 
              placeholder="Write your article content here (Markdown supported)..." 
              className="min-h-[400px]"
              {...form.register("content")} 
            />
            {errors.content && <p className="text-sm text-destructive">{errors.content.message}</p>}
          </div>
        </div>

        <div className="space-y-6">
          <div className="p-4 border rounded-xl bg-muted/20 space-y-4">
            <h3 className="font-heading font-semibold text-lg">Publish Settings</h3>
            
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <select 
                id="category"
                className="flex h-9 w-full items-center justify-between whitespace-nowrap rounded-lg border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                {...form.register("category")}
              >
                <option value="national">National</option>
                <option value="business">Business</option>
                <option value="economy">Economy</option>
                <option value="tech">Tech</option>
                <option value="sport">Sport</option>
              </select>
              {errors.category && <p className="text-sm text-destructive">{errors.category.message}</p>}
            </div>

            <div className="space-y-2">
              <Label>Cover Image</Label>
              <div className="border-2 border-dashed rounded-xl h-32 flex flex-col items-center justify-center text-muted-foreground hover:bg-muted/50 transition-colors cursor-pointer">
                <ImageIcon className="h-6 w-6 mb-2" />
                <span className="text-sm font-medium">Upload Image</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};
