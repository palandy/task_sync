import { FormState } from "../../_lib/definitions"

export default function Errors({className, formState} : {className: string, formState: FormState}) {
  return (
    <div
     className={className}
    >
      {formState?.errors?.email && <p>{formState.errors.email}</p>}
      {formState?.errors?.password && (
        <div>
          <p>Password must:</p>
          <ul>
            {formState.errors.password.map((error) => (
              <li key={error}>- {error}</li>
            ))}
          </ul>
        </div>
      )}
      {formState?.errors?.name && <p>Name: {formState.errors.name}</p>}
      {formState?.errors?.breakInterval && <p>Break Interval: {formState.errors.breakInterval}</p>}
      {formState?.errors?.countInterval && <p>Count Interval: {formState.errors.countInterval}</p>}
      {formState?.errors?.workInterval && <p>Work Interval: {formState.errors.workInterval}</p>}
      {formState?.message && <p>Message: {formState.message}</p>}
    </div>
  )
}