import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PasswordInput from '@/Components/PasswordInput';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, useForm } from '@inertiajs/react';

export default function ResetPassword({ token, email }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        token: token,
        email: email,
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('password.store'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Atur ulang kata sandi" />

            <div className="auth-intro">
                <h1 className="auth-title">Buat kata sandi baru.</h1>
                <p className="auth-description">
                    Pilih kata sandi baru untuk melanjutkan ke akun Anda.
                </p>
            </div>

            <form className="auth-form" onSubmit={submit}>
                <div>
                    <InputLabel
                        className="auth-label"
                        htmlFor="email"
                        value="Email"
                    />

                    <TextInput
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        className="auth-input"
                        autoComplete="username"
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

                <div>
                    <InputLabel
                        className="auth-label"
                        htmlFor="password"
                        value="Kata sandi baru"
                    />

                    <PasswordInput
                        id="password"
                        name="password"
                        value={data.password}
                        className="auth-input"
                        autoComplete="new-password"
                        required
                        isFocused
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
                        className="auth-label"
                        htmlFor="password_confirmation"
                        value="Konfirmasi kata sandi"
                    />

                    <PasswordInput
                        id="password_confirmation"
                        name="password_confirmation"
                        value={data.password_confirmation}
                        className="auth-input"
                        autoComplete="new-password"
                        required
                        aria-invalid={Boolean(errors.password_confirmation)}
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

                <PrimaryButton className="auth-submit" disabled={processing}>
                    {processing ? 'Menyimpan...' : 'Simpan kata sandi baru'}
                </PrimaryButton>
            </form>
        </GuestLayout>
    );
}
