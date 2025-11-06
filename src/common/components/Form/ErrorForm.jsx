export const ErrorForm = ({ errors }) => {
    return (
      errors &&
      errors.map(e => (
        <div className="error" key={e}>
          {e}
        </div>
      ))
    )
  }
  