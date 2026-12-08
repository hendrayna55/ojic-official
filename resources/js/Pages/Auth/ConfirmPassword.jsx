import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PasswordInput from '@/Components/PasswordInput';
import PrimaryButton from '@/Components/PrimaryButton';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, useForm } from '@inertiajs/react';

export default function ConfirmPassword() {
    const { data, setData, post, processing, errors, reset } = useForm({
        password: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post(route('password.confirm'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Konfirmasi kata sandi" />

            <div className="auth-intro">
                <h1 className="auth-title">Konfirmasi kata sandi.</h1>
                <p className="auth-description">
                    Area ini dilindungi. Masukkan kata sandi untuk melanjutkan.
                </p>
            </div>

            <form className="auth-form" onSubmit={submit}>
                <div>
                    <InputLabel
                        className="auth-label"
                        htmlFor="password"
                        value="Kata sandi"
                    />

                    <PasswordInput
                        id="password"
                        name="password"
                        value={data.password}
                        className="auth-input"
                        autoComplete="current-password"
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

                <PrimaryButton className="auth-submit" disabled={processing}>
                    {processing ? 'Memeriksa...' : 'Konfirmasi'}
                </PrimaryButton>
            </form>
        </GuestLayout>
    );
}
