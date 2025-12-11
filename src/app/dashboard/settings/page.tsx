"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { DashboardHeader } from "@/components/ui/dashboard-header";
import { useApi } from "@/hooks/use-api";
import { Camera, LogOut, Pencil } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { useUser } from "@/hooks/use-user";
import { toast } from "sonner";

interface User {
  id: number;
  name: string;
  email: string;
  image?: string;
}

export default function SettingsPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const { fetchUser } = useUser();
  const [isEditing, setIsEditing] = useState(false);
  const [isEditingEmail, setIsEditingEmail] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [actionLoading, setActionLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const {
    data: user,
    isLoading: userLoading,
    error: userError,
    refetch: refetchUser,
  } = useApi<User>("/profile");
  const { execute: executeApi } = useApi("/profile", {
    skip: true,
    initialLoading: false,
  });

  const searchParams = useSearchParams();
  const msg = searchParams.get("msg");

  useEffect(() => {
    if (msg) {
      toast.info(msg);
    }
  }, [msg]);

  useEffect(() => {
    if (user?.name) {
      setName(user.name);
    }
    if (user?.email) {
      setEmail(user.email);
    }
  }, [user]);

  const handleNameUpdate = async () => {
    if (!name.trim()) return;
    setError("");
    setActionLoading(true);

    try {
      await executeApi({
        method: "PUT",
        body: { name: name.trim() },
      });
      setIsEditing(false);
      await refetchUser();
    } catch (err: any) {
      setError("Failed to update name");
    } finally {
      setActionLoading(false);
    }
  };

  const handleEmailUpdate = async () => {
    if (!email.trim()) return;
    setError("");
    setActionLoading(true);

    try {
      await executeApi({
        endpoint: "/profile/email",
        method: "PUT",
        body: { newEmail: email.trim() },
      });
      setIsEditingEmail(false);
      await refetchUser();
    } catch (err: any) {
      setError("Failed to update email");
    } finally {
      setActionLoading(false);
    }
  };

  const handleImageUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setError("");
    setActionLoading(true);

    const formData = new FormData();
    formData.append("image", file);

    try {
      await executeApi({
        endpoint: "/profile/image",
        method: "PATCH",
        body: formData,
      });
      await refetchUser();
    } catch (err: any) {
      setError("Failed to update profile image");
    } finally {
      setActionLoading(false);
    }
  };

  const handleSignOut = async () => {
    setActionLoading(true);
    try {
      await executeApi({
        endpoint: "/auth/sign-out",
        method: "POST",
      });
      await fetchUser();
      router.replace("/");
    } catch (err: any) {
      console.error("Failed to sign out:", err);
      setActionLoading(false);
    }
  };

  if (userLoading) {
    return (
      <div className="flex-1 w-full flex flex-col">
        <DashboardHeader title="Settings" />

        <main className="flex-1 overflow-auto container mx-auto p-6">
          <div className="max-w-2xl mx-auto space-y-6">
            <Card className="group relative overflow-hidden border-border bg-card">
              <div className="p-6">
                <Skeleton className="h-7 w-40 mb-6" />
                <div className="space-y-6">
                  <div className="flex flex-col items-center gap-4">
                    <Skeleton className="w-32 h-32 rounded-full" />
                    <Skeleton className="h-4 w-64" />
                  </div>

                  <div className="space-y-3">
                    <Skeleton className="h-4 w-12" />
                    <div className="flex gap-2">
                      <Skeleton className="flex-1 h-11" />
                      <Skeleton className="h-11 w-20" />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Skeleton className="h-4 w-12" />
                    <Skeleton className="h-11 w-full" />
                  </div>
                </div>
              </div>
            </Card>

            <Card className="group relative overflow-hidden border-border bg-card">
              <div className="p-6">
                <Skeleton className="h-7 w-24 mb-6" />
                <Skeleton className="h-11 w-36" />
              </div>
            </Card>
          </div>
        </main>
      </div>
    );
  }

  // Show error if failed to load user data
  if (userError || !user) {
    return (
      <div className="flex-1 w-full flex flex-col">
        <DashboardHeader title="Settings" />

        <main className="flex-1 overflow-auto container mx-auto p-6">
          <div className="max-w-2xl mx-auto">
            <div className="bg-destructive/10 border border-destructive/50 rounded-lg p-4">
              <p className="text-sm text-destructive">
                Failed to load profile: {userError || "User not found"}
              </p>
              <Button
                onClick={() => refetchUser()}
                variant="outline"
                size="sm"
                className="mt-3"
              >
                Try Again
              </Button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex-1 w-full flex flex-col">
      <DashboardHeader title="Settings" />

      <main className="flex-1 overflow-auto container mx-auto p-6">
        <div className="max-w-2xl mx-auto space-y-6">
          {error && (
            <div className="bg-destructive/10 border border-destructive/50 rounded-lg p-3">
              <p className="text-sm text-destructive">{error}</p>
            </div>
          )}

          {/* Profile Section */}
          <Card className="group relative overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300 ease-out">
            <div className="p-6">
              <h2 className="text-xl font-bold text-foreground mb-6">
                Profile Settings
              </h2>
              <div className="space-y-6">
                {/* Profile Image */}
                <div className="flex flex-col items-center gap-4">
                  <div className="relative">
                    <div className="w-32 h-32 rounded-full overflow-hidden bg-muted/30 border-2 border-border">
                      {user?.image ? (
                        <Image
                          src={user.image}
                          alt="Profile"
                          width={128}
                          height={128}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                          <Camera className="w-10 h-10" />
                        </div>
                      )}
                    </div>
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="absolute bottom-1 right-1 p-2.5 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 shadow-lg border-2 border-background transition-colors"
                      disabled={actionLoading}
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleImageUpload}
                      accept="image/*"
                      className="hidden"
                      disabled={actionLoading}
                    />
                  </div>
                  <p className="text-sm text-muted-foreground font-medium text-center">
                    Click the edit button to change your profile picture
                  </p>
                </div>

                {/* Name */}
                <div className="space-y-3">
                  <label className="text-sm font-semibold text-foreground">
                    Name
                  </label>
                  <div className="flex gap-2">
                    {isEditing ? (
                      <Input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your name"
                        disabled={actionLoading}
                        className="h-11"
                      />
                    ) : (
                      <div className="flex-1 py-2.5 px-4 border rounded-lg bg-muted/30 font-medium text-foreground">
                        {user?.name}
                      </div>
                    )}

                    {isEditing ? (
                      <div className="flex gap-2">
                        <Button
                          onClick={handleNameUpdate}
                          disabled={actionLoading || !name.trim()}
                          className="h-11 hover:bg-primary/90 transition-colors"
                        >
                          {actionLoading ? "Saving..." : "Save"}
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => {
                            setIsEditing(false);
                            setName(user?.name || "");
                          }}
                          disabled={actionLoading}
                          className="h-11"
                        >
                          Cancel
                        </Button>
                      </div>
                    ) : (
                      <Button
                        variant="outline"
                        onClick={() => setIsEditing(true)}
                        disabled={actionLoading || !user?.name}
                        className="h-11 hover:bg-primary/5 hover:text-primary hover:border-primary/30 transition-colors"
                      >
                        Edit
                      </Button>
                    )}
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-3">
                  <label className="text-sm font-semibold text-foreground">
                    Email
                  </label>
                  <div className="flex gap-2">
                    {isEditingEmail ? (
                      <Input
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        disabled={actionLoading}
                        className="h-11"
                      />
                    ) : (
                      <div className="flex-1 py-2.5 px-4 border rounded-lg bg-muted/30 font-medium text-foreground">
                        {user?.email}
                      </div>
                    )}

                    {isEditingEmail ? (
                      <div className="flex gap-2">
                        <Button
                          onClick={handleEmailUpdate}
                          disabled={actionLoading || !email.trim()}
                          className="h-11 hover:bg-primary/90 transition-colors"
                        >
                          {actionLoading ? "Saving..." : "Save"}
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => {
                            setIsEditingEmail(false);
                            setEmail(user?.email || "");
                          }}
                          disabled={actionLoading}
                          className="h-11"
                        >
                          Cancel
                        </Button>
                      </div>
                    ) : (
                      <Button
                        variant="outline"
                        onClick={() => setIsEditingEmail(true)}
                        disabled={actionLoading || !user?.email}
                        className="h-11 hover:bg-primary/5 hover:text-primary hover:border-primary/30 transition-colors"
                      >
                        Edit
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Account Section */}
          <Card className="group relative overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300 ease-out">
            <div className="p-6">
              <h2 className="text-xl font-bold text-foreground mb-6">
                Account
              </h2>
              <div className="space-y-4">
                <div className="bg-muted/30 rounded-lg p-4 border border-border/50">
                  <p className="text-sm text-muted-foreground mb-4 font-medium">
                    Sign out of your account. You'll need to sign in again to
                    access your data.
                  </p>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        variant="destructive"
                        disabled={actionLoading}
                        className="w-full sm:w-auto h-11 hover:bg-destructive/90 transition-colors"
                      >
                        <LogOut className="w-4 h-4 mr-2" />
                        {actionLoading ? "Signing out..." : "Sign out"}
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>
                          Are you sure you want to sign out?
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                          You will need to sign in again to access your account.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel disabled={actionLoading}>
                          Cancel
                        </AlertDialogCancel>
                        <AlertDialogAction
                          onClick={handleSignOut}
                          disabled={actionLoading}
                          className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                          {actionLoading ? "Signing out..." : "Sign out"}
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
