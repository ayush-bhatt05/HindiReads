import React from 'react';

const InputField = ({ label, name, type = 'text', register, placeholder }) => {
  const sharedClasses = "input-premium mt-2";

  return (
    <div className="mb-4">
      <label className="block text-sm font-bold text-slate-700 dark:text-slate-200">{label}</label>
      {type === "textarea" ? (
        <textarea
          {...register(name, { required: true })}
          className={`${sharedClasses} min-h-28 resize-none`}
          placeholder={placeholder}
        />
      ) : (
        <input
          type={type}
          {...register(name, { required: true })}
          className={sharedClasses}
          placeholder={placeholder}
        />
      )}
    </div>
  );
};

export default InputField;
