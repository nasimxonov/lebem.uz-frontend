"use client";

import { Routes, Route, Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Package, FolderTree, LogOut, KeyRound, X, Loader2, BotMessageSquare } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import CategoriesManagement from "./CategoriesManagement";
import ProductsManagement from "./ProductsManagement";
import React, { useState } from "react";
import { toast } from "sonner";
import { useMutation } from "@tanstack/react-query";
import { api } from "@/lib/api";
import UsersManagement from "./TelegramBotManagement";

interface IChangePassword {
  oldPassword: string;
  newPassword: string;
}

interface IChangePasswordResponse {
  status?: string;
  statusCode: number;
  message?: string;
}

export default function AdminPage() {
  const { logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [isChangePasswordModalOpen, setChangePasswordModalOpen] = useState(false);

  const [oldPassword, setOldPassword] = useState<string>("");
  const [newPassword, setNewPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");

  const { isPending: isSubmitting, ...changePasswordMutation } = useMutation({
    mutationFn: (data: IChangePassword) => api.post<IChangePasswordResponse>("/users/change-password", data),
  });

  const navItems = [
    { path: "/admin", label: "Products", icon: Package },
    { path: "/admin/categories", label: "Categories", icon: FolderTree },
    { path: "/admin/bot-users", label: "Telegram Users", icon: BotMessageSquare },
  ];

  const isActive = (path: string) => {
    if (path === "/admin") {
      return location.pathname === "/admin";
    }
    return location.pathname.startsWith(path);
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error("New passwords do not match");
      return;
    }

    try {
      const res = await changePasswordMutation.mutateAsync({ newPassword, oldPassword });

      console.log(res.status);

      if (res.status === "ok") {
        toast.success("Password changed successfully");

        setChangePasswordModalOpen(false);
        logout();

        return navigate("/login");
      } else {
        toast.error(res.message || "Failed to change password");
      }
    } catch (err: any) {
      const message = err.response?.data?.message || err.message || "Failed to change password";

      toast.error(message);
    }
  };

  return (
    <div className="min-h-screen bg-muted">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <nav className="bg-background rounded-sm p-4 space-y-2 sticky top-24">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-sm transition-colors ${
                    isActive(item.path)
                      ? "bg-primary text-white"
                      : "text-foreground/70 hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              ))}

              <button
                onClick={() => setChangePasswordModalOpen(true)}
                className="w-full mt-2 flex items-center justify-start space-x-3 px-4 py-3 rounded-sm transition-colors bg-blue-600 text-white hover:bg-blue-700"
                title="Change Password"
                aria-label="Change Password"
              >
                <KeyRound className="w-5 h-5" />
                <span className="font-medium">Change Password</span>
              </button>

              {/* Sidebar logout button */}
              <button
                onClick={() => {
                  logout();
                  navigate("/login");
                }}
                className="w-full mt-2 flex items-center justify-start space-x-3 px-4 py-3 rounded-sm transition-colors bg-destructive text-destructive-foreground hover:brightness-95"
                title="Logout"
                aria-label="Logout"
              >
                <LogOut className="w-5 h-5" />
                <span className="font-medium">Logout</span>
              </button>
            </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Routes>
                <Route index element={<ProductsManagement />} />
                <Route path="categories" element={<CategoriesManagement />} />
                <Route path="bot-users" element={<UsersManagement />} />
              </Routes>
            </motion.div>
          </main>

          {/* Change Password Modal */}
          <AnimatePresence>
            {isChangePasswordModalOpen && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setChangePasswordModalOpen(false)}
                  className="fixed inset-0 h-full bg-black/60 backdrop-blur-sm z-50"
                />
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="bg-background rounded-xl shadow-2xl max-w-lg w-full"
                  >
                    {/* Header */}
                    <div className="flex items-center justify-between p-6 border-b bg-card/50">
                      <h2 className="text-2xl font-serif font-bold text-foreground">Change Password</h2>
                      <button
                        onClick={() => setChangePasswordModalOpen(false)}
                        className="p-2 hover:bg-muted rounded-full transition-colors"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Body */}
                    <form onSubmit={handleChangePassword}>
                      <div className="p-6 space-y-5">
                        <div>
                          <label className="block text-sm font-semibold mb-2">Current Password</label>
                          <input
                            type="password"
                            required
                            value={oldPassword}
                            onChange={(e) => setOldPassword(e.target.value)}
                            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary/50"
                            placeholder="Enter current password"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold mb-2">New Password</label>
                          <input
                            type="password"
                            required
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary/50"
                            placeholder="Enter new password"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold mb-2">Confirm New Password</label>
                          <input
                            type="password"
                            required
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary/50"
                            placeholder="Re-enter new password"
                          />
                        </div>
                      </div>

                      {/* Footer */}
                      <div className="flex gap-3 p-6 border-t bg-card/50">
                        <button
                          type="button"
                          onClick={() => setChangePasswordModalOpen(false)}
                          className="flex-1 px-6 py-3 border rounded-lg hover:bg-muted transition-colors"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="flex-1 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2 className="w-5 h-5 animate-spin" />
                              <span>Saving...</span>
                            </>
                          ) : (
                            <span>Update</span>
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
      </div>
    </div>
  );
}
