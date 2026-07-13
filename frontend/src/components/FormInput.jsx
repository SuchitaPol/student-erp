import React, { useState } from 'react';
import { Form, InputGroup, Button } from 'react-bootstrap';
import { Eye, EyeOff } from 'lucide-react';

const FormInput = ({
  label,
  icon: Icon,
  type = 'text',
  placeholder,
  value,
  onChange,
  name,
  required = false,
  isPassword = false,
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Form.Group className="mb-3">
      {label && <Form.Label className="small fw-bold text-muted text-uppercase">{label}</Form.Label>}
      <InputGroup className="rounded-pill overflow-hidden border shadow-sm">
        {Icon && (
          <InputGroup.Text className="bg-light border-0 ps-3">
            <Icon size={18} className="text-muted" />
          </InputGroup.Text>
        )}
        <Form.Control
          type={isPassword ? (showPassword ? 'text' : 'password') : type}
          name={name}
          placeholder={placeholder}
          required={required}
          className="border-0 py-2 focus-none"
          value={value}
          onChange={onChange}
          {...props}
        />
        {isPassword && (
          <Button 
            variant="link" 
            className="text-muted border-0 bg-transparent pe-3 d-flex align-items-center justify-content-center hover-text-primary" 
            onClick={() => setShowPassword(!showPassword)}
            style={{ textDecoration: 'none', boxShadow: 'none' }}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </Button>
        )}
      </InputGroup>
    </Form.Group>
  );
};

export default FormInput;
