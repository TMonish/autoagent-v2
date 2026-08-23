"use client";

import { useState } from "react";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";

export function DangerZoneSettings() {
  const [showDeleteTasksDialog, setShowDeleteTasksDialog] = useState(false);
  const [showDeleteAccountDialog, setShowDeleteAccountDialog] = useState(false);
  const [confirmText, setConfirmText] = useState("");

  const handleDeleteAllTasks = () => {
    if (confirmText.toLowerCase() === "delete") {
      toast.success("All tasks deleted");
      setShowDeleteTasksDialog(false);
      setConfirmText("");
    } else {
      toast.error("Confirmation text does not match");
    }
  };

  const handleDeleteAccount = () => {
    if (confirmText.toLowerCase() === "delete account") {
      toast.success("Account deletion initiated");
      setShowDeleteAccountDialog(false);
      setConfirmText("");
    } else {
      toast.error("Confirmation text does not match");
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-[#1D1D1F] dark:text-white">Danger Zone</h1>
        <p className="mt-2 text-[#6E6E73] dark:text-[#a0a0a0]">
          Irreversible actions that will permanently affect your account
        </p>
      </div>

      {/* Delete All Tasks */}
      <div className="rounded-xl border-2 border-red-200 bg-red-50 p-6 dark:border-red-900 dark:bg-red-950">
        <div className="mb-4 flex items-start gap-3">
          <AlertTriangle size={24} className="shrink-0 text-red-600 dark:text-red-400" />
          <div>
            <h2 className="font-semibold text-red-900 dark:text-red-100">
              Delete All Tasks
            </h2>
            <p className="mt-1 text-sm text-red-800 dark:text-red-200">
              Permanently delete all your research history. This action cannot be undone.
            </p>
          </div>
        </div>
        <Button
          onClick={() => setShowDeleteTasksDialog(true)}
          className="w-full border-2 border-red-500 bg-white text-red-600 hover:bg-red-50 dark:bg-[#1a1a1a] dark:text-red-400 dark:hover:bg-red-950"
          variant="outline"
        >
          Delete All Tasks
        </Button>
      </div>

      {/* Delete Account */}
      <div className="rounded-xl border-2 border-red-500 bg-red-50 p-6 dark:border-red-600 dark:bg-red-950">
        <div className="mb-4 flex items-start gap-3">
          <AlertTriangle size={24} className="shrink-0 text-red-600 dark:text-red-400" />
          <div>
            <h2 className="font-semibold text-red-900 dark:text-red-100">
              Delete Account
            </h2>
            <p className="mt-1 text-sm text-red-800 dark:text-red-200">
              Permanently delete your account and all associated data. This action cannot be
              undone.
            </p>
          </div>
        </div>
        <Button
          onClick={() => setShowDeleteAccountDialog(true)}
          className="w-full bg-red-600 text-white hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-800"
        >
          Delete Account
        </Button>
      </div>

      {/* Delete Tasks Dialog */}
      {showDeleteTasksDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20">
          <div className="w-full max-w-md rounded-xl border border-[#D2D2D7] bg-white p-6 dark:border-[#333333] dark:bg-[#2a2a2a]">
            <h3 className="text-lg font-semibold text-red-600 dark:text-red-400">
              Confirm Delete All Tasks
            </h3>
            <p className="mt-2 text-sm text-[#6E6E73] dark:text-[#a0a0a0]">
              Type "delete" to confirm. This action cannot be undone.
            </p>
            <input
              type="text"
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              placeholder='Type "delete"'
              className="mt-4 w-full rounded-lg border border-[#D2D2D7] bg-white px-4 py-2 text-[#1D1D1F] dark:border-[#333333] dark:bg-[#1a1a1a] dark:text-white"
            />
            <div className="mt-6 flex gap-3">
              <Button
                onClick={() => {
                  setShowDeleteTasksDialog(false);
                  setConfirmText("");
                }}
                variant="outline"
                className="flex-1 border-[#D2D2D7] text-[#1D1D1F] dark:border-[#333333] dark:text-white"
              >
                Cancel
              </Button>
              <Button
                onClick={handleDeleteAllTasks}
                className="flex-1 bg-red-600 text-white hover:bg-red-700"
              >
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Account Dialog */}
      {showDeleteAccountDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20">
          <div className="w-full max-w-md rounded-xl border border-[#D2D2D7] bg-white p-6 dark:border-[#333333] dark:bg-[#2a2a2a]">
            <h3 className="text-lg font-semibold text-red-600 dark:text-red-400">
              Confirm Delete Account
            </h3>
            <p className="mt-2 text-sm text-[#6E6E73] dark:text-[#a0a0a0]">
              Type "delete account" to confirm. This action is permanent.
            </p>
            <input
              type="text"
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              placeholder='Type "delete account"'
              className="mt-4 w-full rounded-lg border border-[#D2D2D7] bg-white px-4 py-2 text-[#1D1D1F] dark:border-[#333333] dark:bg-[#1a1a1a] dark:text-white"
            />
            <div className="mt-6 flex gap-3">
              <Button
                onClick={() => {
                  setShowDeleteAccountDialog(false);
                  setConfirmText("");
                }}
                variant="outline"
                className="flex-1 border-[#D2D2D7] text-[#1D1D1F] dark:border-[#333333] dark:text-white"
              >
                Cancel
              </Button>
              <Button
                onClick={handleDeleteAccount}
                className="flex-1 bg-red-600 text-white hover:bg-red-700"
              >
                Delete Account
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
