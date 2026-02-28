function InputField({ label, type, value, onChange }) {
  return (
    <div className="mb-3">
      <label className="form-label">{label}</label>
      <input
        className="form-control"
        type={type}
        value={value}
        onChange={onChange}
        required
      />
    </div>
  );
}

export default InputField;
