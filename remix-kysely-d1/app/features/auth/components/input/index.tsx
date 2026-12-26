import { ErrorMessageList } from "../error-message-list";

type Props = {
	label: string;
	errors?: string[];
} & React.ComponentPropsWithoutRef<"input">;

export function Input({ label, errors, ...props }: Props) {
	return (
		<div>
			<label className="block">
				<span className="block">{label}</span>
				<input {...props} className="rounded w-full p-2" />
			</label>
			<ErrorMessageList>{errors}</ErrorMessageList>
		</div>
	);
}
