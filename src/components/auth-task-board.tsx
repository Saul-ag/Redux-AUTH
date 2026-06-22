"use client";

import styles from "@/app/page.module.css";
import { useFirebaseAuth } from "@/hooks/use-firebase-auth";
import { TaskDemo } from "@/components/task-demo";

export function AuthTaskBoard() {
  const auth = useFirebaseAuth();

  if (auth.isBootstrapping) {
    return (
      <section className={styles.board}>
        <div className={styles.panel}>
          <p className={styles.eyebrow}>Firebase Auth</p>
          <h1 className={styles.title}>Cargando sesion...</h1>
          <p className={styles.description}>
            Estamos verificando si ya existe una sesion activa en este navegador.
          </p>
        </div>
      </section>
    );
  }

  if (!auth.isAuthenticated) {
    return (
      <section className={styles.board}>
        <div className={styles.panel}>
          <p className={styles.eyebrow}>Firebase Auth</p>
          <h1 className={styles.title}>{auth.title}</h1>
          <p className={styles.description}>{auth.helperText}</p>

          <form className={styles.form} onSubmit={auth.onSubmit}>
            <label className={styles.label} htmlFor="email">
              Correo
            </label>
            <input
              id="email"
              className={styles.input}
              type="email"
              value={auth.email}
              onChange={auth.onEmailChange}
              placeholder="correo@ejemplo.com"
            />

            <label className={styles.label} htmlFor="password">
              Contrasena
            </label>
            <input
              id="password"
              className={styles.input}
              type="password"
              value={auth.password}
              onChange={auth.onPasswordChange}
              placeholder="Minimo 6 caracteres"
            />

            {auth.errorMessage ? (
              <p className={styles.errorMessage}>{auth.errorMessage}</p>
            ) : null}

            <div className={styles.authActions}>
              <button
                className={styles.primaryButton}
                type="submit"
                disabled={auth.isSubmitting}
              >
                {auth.isSubmitting ? "Procesando..." : auth.submitLabel}
              </button>

              <button
                type="button"
                className={styles.ghostButton}
                onClick={
                  auth.mode === "login"
                    ? auth.setRegisterMode
                    : auth.setLoginMode
                }
              >
                {auth.toggleLabel}
              </button>
            </div>
          </form>

          <div className={styles.divider}>
            <span>o continua con</span>
          </div>

          <button
            type="button"
            className={styles.googleButton}
            onClick={auth.onGoogleLogin}
            disabled={auth.isSubmitting}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84c-.21 1.13-.85 2.09-1.81 2.73v2.27h2.92c1.71-1.57 2.69-3.88 2.69-6.64z"/>
              <path fill="#34A853" d="M9 18c2.43 0 4.47-.81 5.96-2.18l-2.92-2.27c-.81.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.71H.96v2.33C2.44 15.98 5.48 18 9 18z"/>
              <path fill="#FBBC05" d="M3.97 10.7c-.18-.54-.28-1.11-.28-1.7s.1-1.16.28-1.7V4.97H.96C.35 6.19 0 7.55 0 9s.35 2.81.96 4.03l3.01-2.33z"/>
              <path fill="#EA4335" d="M9 3.58c1.32 0 2.51.45 3.44 1.35l2.59-2.59C13.46.89 11.43 0 9 0 5.48 0 2.44 2.02.96 4.97l3.01 2.33C4.68 5.16 6.66 3.58 9 3.58z"/>
            </svg>
            Continuar con Google
          </button>
        </div>

        <div className={styles.panel}>
          <div className={styles.listHeader}>
            <h2>Que queda listo</h2>
            <span>Email y contrasena</span>
          </div>

          <ul className={styles.taskList}>
            <li className={styles.taskItem}>
              <div className={styles.taskBody}>
                <p className={styles.taskText}>
                  El hook se encarga del registro, login, logout y del listener
                  de sesion.
                </p>
                <span className={styles.taskMeta}>
                  Todo el flujo de auth vive fuera de los componentes.
                </span>
              </div>
            </li>
            <li className={styles.taskItem}>
              <div className={styles.taskBody}>
                <p className={styles.taskText}>
                  Firebase se inicializa una sola vez y usa variables
                  `NEXT_PUBLIC_...`.
                </p>
                <span className={styles.taskMeta}>
                  Solo falta conectar las credenciales reales del proyecto.
                </span>
              </div>
            </li>
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.authenticatedLayout}>
      <div className={styles.board}>
        <div className={styles.panel}>
          <div className={styles.authHeader}>
            <div>
              <p className={styles.eyebrow}>Sesion activa</p>
              <h1 className={styles.title}>
                Hola, {auth.currentUser?.displayName ?? auth.currentUser?.email}
              </h1>
              <p className={styles.description}>
                Tu acceso ya esta gestionado por Firebase Authentication.
              </p>
            </div>

            <button
              type="button"
              className={styles.ghostButton}
              onClick={auth.onLogout}
              disabled={auth.isSubmitting}
            >
              Cerrar sesion
            </button>
          </div>
        </div>
      </div>

      <TaskDemo />
    </section>
  );
}