import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PasswordInput from '@/Components/PasswordInput';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        first_name: '',
        last_name: '',
        username: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Daftar" />

            <div className="auth-intro">
                <h1 className="auth-title">
                    Buat akun baru.
                </h1>
                <p className="auth-description">
                    Isi beberapa detail, lalu Anda siap memulai.
                </p>
            </div>

            <form onSubmit={submit} className="auth-form">
                <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                        <InputLabel
                            htmlFor="first_name"
                            value="Nama depan"
                            className="auth-label"
                        />
                        <TextInput
                            id="first_name"
                            name="first_name"
                            value={data.first_name}
                            className="auth-input"
                            autoComplete="given-name"
                            placeholder="Nama depan"
                            required
                            aria-invalid={Boolean(errors.first_name)}
                            aria-describedby={
                                errors.first_name ? 'first-name-error' : undefined
                            }
                            onChange={(e) =>
                                setData('first_name', e.target.value)
                            }
                        />
                        <InputError
                            id="first-name-error"
                            message={errors.first_name}
                            className="auth-error"
                        />
                    </div>

                    <div>
                        <InputLabel
                            htmlFor="last_name"
                            value="Nama belakang"
                            className="auth-label"
                        />
                        <TextInput
                            id="last_name"
                            name="last_name"
                            value={data.last_name}
                            className="auth-input"
                            autoComplete="family-name"
                            placeholder="Nama belakang"
                            aria-invalid={Boolean(errors.last_name)}
                            aria-describedby={
                                errors.last_name ? 'last-name-error' : undefined
                            }
                            onChange={(e) =>
                                setData('last_name', e.target.value)
                            }
                        />
                        <InputError
                            id="last-name-error"
                            message={errors.last_name}
                            className="auth-error"
                        />
                    </div>
                </div>

                <div>
                    <InputLabel
                        htmlFor="username"
                        value="Username"
                        className="auth-label"
                    />
                    <TextInput
                        id="username"
                        name="username"
                        value={data.username}
                        className="auth-input"
                        autoComplete="username"
                        placeholder="Pilih username"
                        required
                        autoCapitalize="none"
                        autoCorrect="off"
                        spellCheck={false}
                        aria-invalid={Boolean(errors.username)}
                        aria-describedby={
                            errors.username ? 'username-error' : undefined
                        }
                        onChange={(e) => setData('username', e.target.value)}
                    />
                    <InputError
                        id="username-error"
                        message={errors.username}
                        className="auth-error"
                    />
                </div>

                <div>
                    <InputLabel
                        htmlFor="email"
                        value="Email"
                        className="auth-label"
                    />
                    <TextInput
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        className="auth-input"
                        autoComplete="email"
                        placeholder="nama@email.com"
                        required
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        onChange={(e) => setData('email', e.target.value)}
                    />
                    <InputError
                        id="email-error"
                        message={errors.email}
                        className="auth-error"
                    />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                        <InputLabel
                            htmlFor="password"
                            value="Kata sandi"
                            className="auth-label"
                        />
                        <PasswordInput
                            id="password"
                            name="password"
                            value={data.password}
                            className="auth-input"
                            autoComplete="new-password"
                            placeholder="Buat kata sandi"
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
                    <div>
                        <InputLabel
                            htmlFor="password_confirmation"
                            value="Ulangi kata sandi"
                            className="auth-label"
                        />
                        <PasswordInput
                            id="password_confirmation"
                            name="password_confirmation"
                            value={data.password_confirmation}
                            className="auth-input"
                            autoComplete="new-password"
                            placeholder="Ulangi kata sandi"
                            required
                            aria-invalid={Boolean(
                                errors.password_confirmation,
                            )}
                            aria-describedby={
                                errors.password_confirmation
                                    ? 'password-confirmation-error'
                                    : undefined
                            }
                            onChange={(e) =>
                                setData('password_confirmation', e.target.value)
                            }
                        />
                        <InputError
                            id="password-confirmation-error"
                            message={errors.password_confirmation}
                            className="auth-error"
                        />
                    </div>
                </div>

                <PrimaryButton
                    className="auth-submit"
                    disabled={processing}
                >
                    {processing ? 'Sedang membuat akun...' : 'Buat akun'}
                </PrimaryButton>
            </form>

            <p className="auth-secondary-copy">
                Sudah punya akun?{' '}
                <Link
                    href={route('login')}
                    className="auth-link"
                >
                    Masuk
                </Link>
            </p>
        </GuestLayout>
    );
}
