import { parseAsBoolean, parseAsString, useQueryState } from "nuqs";

import { TaskStatus } from "../types";

export const useCreateTaskModal = () => {
  const [isOpen, setIsOpen] = useQueryState(
    "create-task",
    parseAsBoolean
      .withDefault(false)
      .withOptions({ clearOnDefault: true })
  );

  const [status, setStatus] = useQueryState(
    "create-task-status",
    parseAsString.withOptions({ clearOnDefault: true })
  );

  const open = (taskStatus?: TaskStatus) => {
    setStatus(taskStatus ?? null);
    setIsOpen(true);
  };

  const close = () => {
    setIsOpen(false);
    setStatus(null);
  };

  return {
    isOpen,
    status: status as TaskStatus | null,
    open,
    close,
    setIsOpen,
    setStatus,
  };
};