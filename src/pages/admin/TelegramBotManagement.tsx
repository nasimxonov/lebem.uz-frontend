import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { Send, Image as ImageIcon, X, Loader2 } from "lucide-react";
import { api } from "@/lib/api";

interface BotUser {
  id: string;
  telegramId: string;
  phoneNumber: string;
  fullName: string;
  createdAt: string;
}

export default function UsersManagement() {
  const [selected, setSelected] = useState<string[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [images, setImages] = useState<File[]>([]);
  const [preview, setPreview] = useState<string[]>([]);

  const { data: users, isLoading } = useQuery({
    queryKey: ["bot-users"],
    queryFn: () => api.get<BotUser[]>("/bot/users"),
    // queryFn: () => mockBotUsers,
  });

  const sendMutation = useMutation({
    mutationFn: (data: FormData) =>
      api.post("/bot/send-message", data, { headers: { "Content-Type": "multipart/form-data" } }),
    onSuccess: () => {
      toast.success("Message sent successfully");
      setIsModalOpen(false);
      setMessage("");
      setImages([]);
      setPreview([]);
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.message || "Failed to send message");
    },
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setImages(files);
    setPreview(files.map((f) => URL.createObjectURL(f)));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = new FormData();
    form.append("message", message);
    form.append("target", selected.length > 0 ? "selected" : "all");
    if (selected.length > 0) form.append("user_ids", JSON.stringify(selected));
    images.forEach((img) => form.append("images", img));
    sendMutation.mutate(form);
  };

  const toggleSelect = (id: string) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const allSelected = users && selected.length === users.length;
  const toggleAll = () => {
    if (!users) return;
    setSelected(allSelected ? [] : users.map((u) => u.id));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-bold text-primary mb-2">Bot Users</h1>
          <p className="text-foreground/70">Manage Telegram subscribers</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          disabled={!users || users.length === 0}
          className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl disabled:opacity-50"
        >
          <Send className="w-5 h-5" />
          <span>Send Message</span>
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto border rounded-lg bg-card">
        <table className="w-full text-sm text-left">
          <thead className="bg-muted/50 border-b">
            <tr>
              <th className="p-3">
                <input type="checkbox" checked={allSelected} onChange={toggleAll} />
              </th>
              <th className="p-3">Full Name</th>
              <th className="p-3">Phone Number</th>
              <th className="p-3">Joined</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={5} className="text-center py-8">
                  <Loader2 className="w-6 h-6 animate-spin mx-auto text-muted-foreground" />
                </td>
              </tr>
            ) : users && users.length > 0 ? (
              users.map((u) => (
                <tr key={u.id} className="border-b hover:bg-muted/30 transition-colors">
                  <td className="p-3">
                    <input type="checkbox" checked={selected.includes(u.id)} onChange={() => toggleSelect(u.id)} />
                  </td>
                  <td className="p-3">{u.fullName}</td>
                  <td className="p-3">{u.phoneNumber}</td>
                  <td className="p-3">{new Date(u.createdAt).toLocaleDateString()}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="text-center py-8 text-muted-foreground">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 h-dvh"
            />
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-background rounded-xl shadow-2xl max-w-lg w-full"
              >
                <div className="flex items-center justify-between p-6 border-b bg-card/50">
                  <h2 className="text-2xl font-serif font-bold text-foreground">Send Message</h2>
                  <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-muted rounded-full">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="p-6 space-y-6">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Message</label>
                      <textarea
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full border rounded-lg p-3 bg-background focus:ring-2 focus:ring-primary/50 min-h-[120px]"
                        placeholder="Write your message..."
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-2">Attach Images (optional)</label>
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleFileUpload}
                        className="hidden"
                        id="images"
                      />
                      <label
                        htmlFor="images"
                        className="flex flex-col items-center justify-center border-2 border-dashed rounded-lg h-32 cursor-pointer hover:border-primary transition-colors bg-muted/30"
                      >
                        <ImageIcon className="w-8 h-8 text-muted-foreground" />
                        <p className="text-xs text-muted-foreground mt-1">Click to upload</p>
                      </label>

                      {preview.length > 0 && (
                        <div className="grid grid-cols-3 gap-3 mt-4">
                          {preview.map((src, i) => (
                            <div key={i} className="relative group">
                              <img src={src} alt="preview" className="w-full h-24 object-cover rounded-lg border" />
                              <button
                                type="button"
                                onClick={() => {
                                  setPreview((p) => p.filter((_, idx) => idx !== i));
                                  setImages((f) => f.filter((_, idx) => idx !== i));
                                }}
                                className="absolute top-1 right-1 p-1 bg-black/60 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-3 p-6 border-t bg-card/50">
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="flex-1 px-6 py-3 border rounded-lg hover:bg-muted font-medium"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={sendMutation.isPending}
                      className="flex-1 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {sendMutation.isPending ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <span>Send</span>
                      )}
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
