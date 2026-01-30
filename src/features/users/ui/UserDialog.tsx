type Props = {
  open: boolean;
  onClose: () => {};
  children: React.ReactNode;
};
export const UserDialog = ({ open, onClose, children }: Props) => {
  return <dialog>{children}</dialog>;
};
