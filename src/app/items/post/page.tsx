
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import dynamic from "next/dynamic";
import { useAuth } from "@/hooks/use-auth";
import { createItem } from "@/lib/api";
import { ITEM_CATEGORIES, ITEM_STATUSES } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { CalendarIcon, Loader2, Image as ImageIcon, X } from "lucide-react";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import Image from "next/image";
import { Label } from "@/components/ui/label";

const LocationPicker = dynamic(() => import("@/components/map/LocationPicker").then(mod => mod.LocationPicker), {
  ssr: false,
  loading: () => <Skeleton className="h-80 w-full" />,
});


const formSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters long."),
  description: z.string().min(10, "Description must be at least 10 characters long."),
  category: z.enum(["electronics", "personal", "clothing", "other"]),
  status: z.enum(["lost", "found"]),
  date: z.date(),
  contact: z.string().min(3, "Please provide a valid contact email or phone number."),
  location: z.object({
    lat: z.number(),
    lng: z.number(),
  }),
  imageUrls: z.array(z.string()).max(3, "You can upload a maximum of 3 images.").optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function PostItemPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      category: "other",
      status: "lost",
      date: new Date(),
      contact: user?.email || "",
      location: { lat: 17.785, lng: 83.355 },
      imageUrls: [],
    },
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newPreviews: string[] = [];
      const newImageFiles: string[] = [];
      const totalImages = imagePreviews.length + files.length;

      if (totalImages > 3) {
        toast({
          variant: "destructive",
          title: "Too many images",
          description: "You can only upload a maximum of 3 images.",
        });
        return;
      }

      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          const result = reader.result as string;
          newPreviews.push(result);
          newImageFiles.push(result);
          if (newPreviews.length === files.length) {
            const updatedPreviews = [...imagePreviews, ...newPreviews];
            setImagePreviews(updatedPreviews);
            form.setValue("imageUrls", updatedPreviews);
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };
  
  const removeImage = (index: number) => {
    const updatedPreviews = imagePreviews.filter((_, i) => i !== index);
    setImagePreviews(updatedPreviews);
    form.setValue("imageUrls", updatedPreviews);
  };

  const onSubmit = async (data: FormData) => {
    if (!user) {
      toast({
        variant: "destructive",
        title: "Authentication Error",
        description: "You must be logged in to post an item.",
      });
      return;
    }
    setLoading(true);
    try {
      await createItem({
        ...data,
        imageUrls: data.imageUrls?.length ? data.imageUrls : ["https://picsum.photos/seed/newitem/600/400"],
        userId: user.uid,
        userName: user.displayName || user.email || 'Anonymous',
        userAvatarUrl: user.photoURL || undefined,
      });
      toast({
        title: "Success!",
        description: "Your item has been posted.",
      });
      router.push("/profile");
    } catch (error) {
        console.error("Failed to create item:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to post item. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) {
    return <div className="text-center p-12">Loading...</div>;
  }

  if (!user) {
    router.push('/login');
    return null;
  }

  return (
    <div className="container mx-auto max-w-4xl py-12">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl font-headline text-center">Post a New Item</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <FormField
                  control={form.control}
                  name="status"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Is the item Lost or Found?</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select status" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {ITEM_STATUSES.filter(s => s.value !== 'resolved').map((s) => (
                            <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Category</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a category" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {ITEM_CATEGORIES.map((c) => (
                            <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Title</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Lost Black Leather Wallet" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Provide as much detail as possible..." {...field} rows={5} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="contact"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Contact Phone/Email</FormLabel>
                    <FormControl>
                      <Input placeholder="Your phone or email for people to contact you" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

               <FormField
                control={form.control}
                name="imageUrls"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Images (up to 3)</FormLabel>
                     <FormControl>
                        <div className="flex items-center gap-4">
                           {imagePreviews.map((src, index) => (
                            <div key={index} className="relative w-24 h-24 rounded-md overflow-hidden">
                                <Image src={src} alt={`Preview ${index + 1}`} fill className="object-cover" />
                                <Button
                                    type="button"
                                    variant="destructive"
                                    size="icon"
                                    className="absolute top-1 right-1 h-6 w-6"
                                    onClick={() => removeImage(index)}
                                >
                                    <X className="h-4 w-4" />
                                </Button>
                            </div>
                           ))}
                           {imagePreviews.length < 3 && (
                             <Label htmlFor="image-upload" className="flex flex-col items-center justify-center w-24 h-24 border-2 border-dashed rounded-md cursor-pointer hover:bg-muted">
                               <ImageIcon className="h-8 w-8 text-muted-foreground" />
                               <span className="text-xs text-muted-foreground">Upload</span>
                               <Input 
                                 id="image-upload"
                                 type="file"
                                 multiple
                                 accept="image/png, image/jpeg, image/webp"
                                 className="sr-only"
                                 onChange={handleImageChange}
                               />
                             </Label>
                           )}
                        </div>
                     </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Date Lost/Found</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={"outline"}
                            className={cn(
                              "w-full justify-start text-left font-normal",
                              !field.value && "text-muted-foreground"
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) => date > new Date() || date < new Date("1900-01-01")}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Location</FormLabel>
                    <FormControl>
                      <div className="h-80 w-full rounded-md overflow-hidden border">
                         <LocationPicker
                            value={field.value}
                            onChange={field.onChange}
                         />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full" disabled={loading}>
                 {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Submit Item
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
