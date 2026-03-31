'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from '@/styles/components/ContactForm.module.css';
import { useScrollReveal } from '@/hooks/useScrollReveal';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function ContactForm() {
  const { ref, isVisible } = useScrollReveal();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es requerido';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'El email es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email inválido';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'El mensaje es requerido';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'El mensaje debe tener al menos 10 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Validar en tiempo real si el campo fue tocado
    if (touched[name]) {
      validateFieldOnChange(name, value);
    }
  };

  const validateFieldOnChange = (name: string, value: string) => {
    const newErrors = { ...errors };

    if (name === 'name') {
      if (!value.trim()) {
        newErrors.name = 'El nombre es requerido';
      } else {
        delete newErrors.name;
      }
    } else if (name === 'email') {
      if (!value.trim()) {
        newErrors.email = 'El email es requerido';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        newErrors.email = 'Email inválido';
      } else {
        delete newErrors.email;
      }
    } else if (name === 'message') {
      if (!value.trim()) {
        newErrors.message = 'El mensaje es requerido';
      } else if (value.trim().length < 10) {
        newErrors.message = 'Mínimo 10 caracteres';
      } else {
        delete newErrors.message;
      }
    }

    setErrors(newErrors);
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name } = e.target;
    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));
    validateFieldOnChange(name, formData[name as keyof typeof formData]);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setStatus('loading');

    try {
      const response = await fetch('https://formspree.io/f/xeojdnyl', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTouched({});
        setTimeout(() => setStatus('idle'), 4000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 3000);
      }
    } catch (error) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section className={styles.contact} ref={ref}>
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>Ponte en Contacto</h2>
          <p>Envíame un mensaje y nos conectaremos pronto</p>
        </motion.div>

        <motion.form
          className={styles.form}
          onSubmit={handleSubmit}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.div variants={itemVariants} className={styles.formGroup}>
            <label htmlFor="name">Nombre</label>
            <motion.div
              className={styles.inputWrapper}
              animate={{
                borderColor: errors.name && touched.name ? '#ef4444' : '#d4af37',
              }}
            >
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Tu nombre completo"
                className={errors.name && touched.name ? styles.inputError : ''}
              />
            </motion.div>
            <AnimatePresence>
              {errors.name && touched.name && (
                <motion.p
                  className={styles.errorMessage}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  ✓ {errors.name}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>

          <motion.div variants={itemVariants} className={styles.formGroup}>
            <label htmlFor="email">Email</label>
            <motion.div
              className={styles.inputWrapper}
              animate={{
                borderColor: errors.email && touched.email ? '#ef4444' : '#d4af37',
              }}
            >
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="tu@email.com"
                className={errors.email && touched.email ? styles.inputError : ''}
              />
            </motion.div>
            <AnimatePresence>
              {errors.email && touched.email && (
                <motion.p
                  className={styles.errorMessage}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  ✗ {errors.email}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>

          <motion.div variants={itemVariants} className={styles.formGroup}>
            <label htmlFor="message">Mensaje</label>
            <motion.div
              className={styles.inputWrapper}
              animate={{
                borderColor: errors.message && touched.message ? '#ef4444' : '#d4af37',
              }}
            >
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Cuéntame sobre tu proyecto..."
                rows={6}
                className={errors.message && touched.message ? styles.inputError : ''}
              />
            </motion.div>
            <AnimatePresence>
              {errors.message && touched.message && (
                <motion.p
                  className={styles.errorMessage}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  ✗ {errors.message}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>

          <motion.div variants={itemVariants} className={styles.buttonWrapper}>
            <button 
              type="submit" 
              disabled={status === 'loading' || Object.keys(errors).length > 0}
              className={styles.submitButton}
            >
              {status === 'loading' && (
                <>
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity }}
                    style={{ display: 'inline-block', marginRight: '8px' }}
                  >
                    ⚙️
                  </motion.span>
                  Enviando...
                </>
              )}
              {status === 'idle' && 'Enviar Mensaje'}
              {status === 'success' && '✓ ¡Enviado!'}
              {status === 'error' && '✗ Error al enviar'}
            </button>
          </motion.div>

          <AnimatePresence>
            {status === 'success' && (
              <motion.div
                className={styles.successBox}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
              >
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  ¡Gracias! Tu mensaje ha sido enviado. Me pondré en contacto pronto 🎉
                </motion.p>
              </motion.div>
            )}
            {status === 'error' && (
              <motion.div
                className={styles.errorBox}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
              >
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  Hubo un error al enviar el mensaje. Por favor intenta de nuevo.
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.form>
      </div>
    </section>
  );
}
