import { useMemo, useState } from "react";

const initialFormData = {
  nameAr: "",
  nameEn: "",
  natId: "",
  dob: "",
  mobile: "",
  email: "",
  gov: "",
  gender: "",
  cert: "",
  gradYear: "",
  score: "",
  school: "",
  guardName: "",
  guardMobile: "",
  faculty: "",
  department: "",
  facultyKey: "",
  matchPct: "",
};

export function useFormData() {
  const [formData, setFormData] = useState(initialFormData);

  const api = useMemo(() => ({
    formData,
    setFormData,
    setField: (field, value) => setFormData((current) => ({ ...current, [field]: value })),
    resetForm: () => setFormData(initialFormData),
    updateForm: (nextValues) => setFormData((current) => ({ ...current, ...nextValues })),
  }), [formData]);

  return api;
}
