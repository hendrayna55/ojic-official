import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PasswordInput from '@/Components/PasswordInput';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { useAlert } from '@/Contexts/AlertContext';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { useEffect } from 'react';

export default function Login({ status, canResetPassword }) {
    const { showAlert } = useAlert();
    const { data, setData, post, processing, errors, reset } = useForm({
        login: '',
        password: '',
        remember: false,
    });

    useEffect(() => {
        if (status) {
            showAlert(status, { type: 'info', mode: 'toast' });
        }
    }, [status, showAlert]);

    const submit = (e) => {
        e.preventDefault();

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Masuk" />

            <div className="auth-intro">
                <h1 className="auth-title">
                    Selamat datang kembali.
                </h1>
                <p className="auth-description">
                    Masuk untuk melanjutkan aktivitas Anda.
                </p>
            </div>

            <form onSubmit={submit} className="auth-form">
                <div>
                    <InputLabel
                        htmlFor="login"
                        value="Email atau username"
                        className="auth-label"
                    />
                    <TextInput
                        id="login"
                        type="text"
                        name="login"
                        value={data.login}
                        className="auth-input"
                        autoComplete="username"
                        placeholder="nama@email.com atau username"
                        required
                        autoCapitalize="none"
                        autoCorrect="off"
                        spellCheck={false}
                        aria-invalid={Boolean(errors.login)}
                        aria-describedby={errors.login ? 'login-error' : undefined}
                        onChange={(e) => setData('login', e.target.value)}
                    />
                    <InputError
                        id="login-error"
                        message={errors.login}
                        className="auth-error"
                    />
                </div>

                <div>
                    <div className="flex items-center justify-between gap-3">
                        <InputLabel
                            htmlFor="password"
                            value="Kata sandi"
                            className="auth-label"
                        />
                        {canResetPassword && (
                            <Link
                                href={route('password.request')}
                                className="auth-link"
                            >
                                Lupa kata sandi?
                            </Link>
                        )}
                    </div>
                    <PasswordInput
                        id="password"
                        name="password"
                        value={data.password}
                        className="auth-input"
                        autoComplete="current-password"
                        placeholder="Masukkan kata sandi"
                        required
                        aria-invalid={Boolean(errors.password)}
                        aria-describedby={
                            errors.password ? 'password-error' : undefined
                        }
                        onChange={(e) => setData('password', e.target.value)}
                    />
                    <InputError
                        id="password-error"
                        message={errors.password}
                        className="auth-error"
                    />
                </div>

                <div className="flex items-center">
                    <Checkbox
                        id="remember"
                        name="remember"
                        checked={data.remember}
                        className="auth-checkbox"
                        onChange={(e) =>
                            setData('remember', e.target.checked)
                        }
                    />
                    <label
                        htmlFor="remember"
                        className="ms-2 text-sm"
                    >
                        Ingat saya
                    </label>
                </div>

                <PrimaryButton
                    className="auth-submit"
                    disabled={processing}
                >
                    {processing ? 'Sedang masuk...' : 'Masuk'}
                </PrimaryButton>
            </form>

            <div className="auth-divider">
                <span>atau lanjutkan dengan</span>
            </div>

            <a
                href={route('socialite.redirect')}
                className="auth-provider-button"
            >
                <svg
                    aria-hidden="true"
                    className="h-5 w-5"
                    viewBox="0 0 48 48"
                >
                    <path
                        fill="#EA4335"
                        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"
                    />
                    <path
                        fill="#4285F4"
                        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.74 7.18l7.73 6C44.43 37.88 46.98 31.7 46.98 24.55Z"
                    />
                    <path
                        fill="#FBBC05"
                        d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.53 2.56 10.78l7.97-6.19Z"
                    />
                    <path
                        fill="#34A853"
                        d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.15 1.45-4.92 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"
                    />
                </svg>
                Lanjutkan dengan Google
            </a>

            <p className="auth-secondary-copy">
                Belum punya akun?{' '}
                <Link
                    href={route('register')}
                    className="auth-link"
                >
                    Daftar sekarang
                </Link>
            </p>
        </GuestLayout>
    );
}
