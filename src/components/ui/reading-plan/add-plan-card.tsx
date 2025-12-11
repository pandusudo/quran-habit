import { Button } from "../button";
import { Card } from "../card";
import { Plus } from "lucide-react";
import { CreatePlanDialog } from "./create-plan-dialog";

interface AddPlanCardProps {
  label: string;
  frequency?: string;
  onCreatePlan: (formData: any) => void;
}

export function AddPlanCard({
  label,
  frequency,
  onCreatePlan,
}: AddPlanCardProps) {
  return (
    <Card className="p-4 border-2 border-dashed">
      <CreatePlanDialog
        trigger={
          <Button
            variant="ghost"
            className="w-full h-full min-h-[120px] flex flex-col gap-2"
          >
            <Plus className="w-8 h-8 text-gray-400" />
            <span className="text-gray-600 dark:text-gray-400">{label}</span>
          </Button>
        }
        onCreatePlan={onCreatePlan}
        initialData={{
          frequency: frequency,
        }}
      />
    </Card>
  );
}
