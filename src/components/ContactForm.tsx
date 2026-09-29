'use client';

import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import styles from '@/styles/components/ContactForm.module.css';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type FormField = 'name' | 'email' | 'message';

const FORMSPREE_ENDPOINT =
  process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || 'https://formspree.io/f/xeojdnyl';

export default function ContactForm() {
  const reduceMotion = useReducedMotion();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    // Honeypot field: real users never fill this in (it's visually hidden).
    // Bots that auto-fill every field will trip it, letting us silently drop the submission.
    company: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // Single source of truth for field validation, used both on submit and on change/blur.
  const validateField = (name: FormField, value: string): string | undefined => {
    switch (name) {
      case 'name':
        if (!value.trim()) return 'El nombre es requerido';
        return undefined;
      case 'email':
        if (!value.trim()) return 'El email es requerido';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Email inválido';
        return undefined;
      case 'message':
        if (!value.trim()) return 'El mensaje es requerido';
        if (value.trim().length < 10) return 'El mensaje debe tener al menos 10 caracteres';
        return undefined;
      default:
        return undefined;
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {
      name: validateField('name', formData.name),
      email: validateField('email', formData.email),
      message: validateField('message', formData.message),
    };

    // Strip out undefined entries so Object.keys reflects only real errors.
    (Object.keys(newErrors) as (keyof FormErrors)[]).forEach((key) => {
      if (newErrors[key] === undefined) delete newErrors[key];
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (touched[name] && (name === 'name' || name === 'email' || name === 'message')) {
      const fieldError = validateField(name, value);
      setErrors((prev) => {
        const next = { ...prev };
        if (fieldError) {
          next[name] = fieldError;
        } else {
          delete next[name];
        }
        return next;
      });
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));

    if (name === 'name' || name === 'email' || name === 'message') {
      const fieldError = validateField(name, value);
      setErrors((prev) => {
        const next = { ...prev };
        if (fieldError) {
          next[name] = fieldError;
        } else {
          delete next[name];
        }
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Honeypot check: if this hidden field has any value, silently treat it as
    // handled without hitting the network, since it's almost certainly a bot.
    if (formData.company) {
      setStatus('success');
      setFormData({ name: '', email: '', message: '', company: '' });
      setTouched({});
      setTimeout(() => setStatus('idle'), 4000);
      return;
    }

    if (!validateForm()) {
      return;
    }

    setStatus('loading');

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '', company: '' });
        setTouched({});
        setTimeout(() => setStatus('idle'), 4000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 3000);
      }
    } catch {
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
    <section className={`${styles.contact} contact-section`} id="contact">
      <div className={`${styles.container} contact-container`}>
        <motion.div
          className={`${styles.header} contact-heading`}
          initial={reduceMotion ? false : { opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.6 }}
          viewport={{ once: true }}
        >
          <h2>Ponte en Contacto</h2>
          <p>Envíame un mensaje y nos conectaremos pronto</p>
          <div className={styles.contactLinks} aria-label="Otros medios de contacto">
            <a href="mailto:barrazagustavo439@gmail.com">Email ↗</a>
            <a href="https://github.com/GustavoBarraza" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/gustavo-barraza-estrada/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          </div>
        </motion.div>

        <motion.form
          className={`${styles.form} contact-form`}
          onSubmit={handleSubmit}
          variants={containerVariants}
          initial={reduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Honeypot field — hidden from real users via CSS, left in the tab order
              trap for bots. Do not remove or visually reveal this input. */}
          <div className={styles.honeypot} aria-hidden="true">
            <label htmlFor="company">Empresa</label>
            <input
              type="text"
              id="company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <motion.div variants={itemVariants} className={`${styles.formGroup} contact-group`}>
            <label htmlFor="name">Nombre</label>
            <motion.div className={`${styles.inputWrapper} contact-input-wrapper ${errors.name && touched.name ? styles.inputErrorWrapper : ''}`}>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Tu nombre completo"
                className={`contact-input ${errors.name && touched.name ? styles.inputError : ''}`}
                aria-invalid={Boolean(errors.name && touched.name)}
                aria-describedby={errors.name && touched.name ? 'name-error' : undefined}
              />
            </motion.div>
            <AnimatePresence>
              {errors.name && touched.name && (
                <motion.p
                  className={styles.errorMessage}
                  id="name-error"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  ✗ {errors.name}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>

          <motion.div variants={itemVariants} className={`${styles.formGroup} contact-group`}>
            <label htmlFor="email">Email</label>
            <motion.div className={`${styles.inputWrapper} contact-input-wrapper ${errors.email && touched.email ? styles.inputErrorWrapper : ''}`}>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="tu@email.com"
                className={`contact-input ${errors.email && touched.email ? styles.inputError : ''}`}
                aria-invalid={Boolean(errors.email && touched.email)}
                aria-describedby={errors.email && touched.email ? 'email-error' : undefined}
              />
            </motion.div>
            <AnimatePresence>
              {errors.email && touched.email && (
                <motion.p
                  className={styles.errorMessage}
                  id="email-error"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  ✗ {errors.email}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>

          <motion.div variants={itemVariants} className={`${styles.formGroup} ${styles.messageGroup} contact-group contact-message-group`}>
            <label htmlFor="message">Mensaje</label>
            <motion.div className={`${styles.inputWrapper} contact-input-wrapper ${errors.message && touched.message ? styles.inputErrorWrapper : ''}`}>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Cuéntame sobre tu proyecto..."
                rows={6}
                className={`contact-input contact-textarea ${errors.message && touched.message ? styles.inputError : ''}`}
                aria-invalid={Boolean(errors.message && touched.message)}
                aria-describedby={errors.message && touched.message ? 'message-error' : undefined}
              />
            </motion.div>
            <AnimatePresence>
              {errors.message && touched.message && (
                <motion.p
                  className={styles.errorMessage}
                  id="message-error"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  ✗ {errors.message}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>

          <motion.div variants={itemVariants} className={`${styles.buttonWrapper} contact-button-wrapper`}>
            <button
              type="submit"
              disabled={status === 'loading' || Object.keys(errors).length > 0}
              className={`${styles.submitButton} contact-submit`}
            >
              {status === 'loading' && (
                <>
                  <motion.span
                    animate={reduceMotion ? undefined : { rotate: 360 }}
                    transition={reduceMotion ? { duration: 0 } : { duration: 1, repeat: Infinity }}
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
                className={`${styles.successBox} contact-success`}
                role="status"
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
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
                className={`${styles.errorBox} contact-error`}
                role="alert"
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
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
