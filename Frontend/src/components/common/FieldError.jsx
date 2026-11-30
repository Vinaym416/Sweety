export default function FieldError({ id, message }) {
    if (!message)
        return null;
    return (<p id={id} className="mt-1.5 text-sm text-destructive" role="alert">
      {message}
    </p>);
}
