import { Alert } from "@heroui/react";
interface ErrorMessageprops {
  error: string;
  status: "accent" | "danger" | "default" | "success" | "warning";
}
export default function ErrorMessage({ error, status }: ErrorMessageprops) {
  return (
    <Alert status={status}>
      <Alert.Indicator />
      <Alert.Content>
        <Alert.Title> {error} </Alert.Title>
      </Alert.Content>
    </Alert>
  );
}
