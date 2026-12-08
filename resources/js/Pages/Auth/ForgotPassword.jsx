import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function ForgotPassword({ status }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('password.email'));
    };

    return (
        <GuestLayout>
            <Head title="Atur ulang kata sandi" />

            <div className="auth-intro">
                <h1 className="auth-title">
                    Atur ulang kata sandi.
                </h1>
                <p className="auth-description">
                    Masukkan alamat email akun Anda. Kami akan mengirimkan
                    tautan untuk membuat kata sandi baru.
                </p>
            </div>

            {status && (
                <div
                    role="status"
                    className="auth-status"
                >
                    {status}
                </div>
            )}

            <form onSubmit={submit} className="auth-form">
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
                        isFocused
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

                <PrimaryButton
                    className="auth-submit"
                    disabled={processing}
                >
                    {processing ? 'Mengirim tautan...' : 'Kirim tautan reset'}
                </PrimaryButton>
            </form>

            <p className="auth-secondary-copy">
                Ingat kata sandi Anda?{' '}
                <Link
                    href={route('login')}
                    className="auth-link"
                >
                    Kembali ke login
                </Link>
            </p>
        </GuestLayout>
    );
}
