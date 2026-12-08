import PrimaryButton from '@/Components/PrimaryButton';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function VerifyEmail({ status }) {
    const { post, processing } = useForm({});

    const submit = (e) => {
        e.preventDefault();

        post(route('verification.send'));
    };

    return (
        <GuestLayout>
            <Head title="Verifikasi email" />

            <div className="auth-intro">
                <h1 className="auth-title">Verifikasi email Anda.</h1>
                <p className="auth-description">
                    Terima kasih sudah mendaftar. Buka tautan verifikasi yang
                    kami kirim ke email Anda. Jika belum menerimanya, kami bisa
                    mengirimkan tautan baru.
                </p>
            </div>

            {status === 'verification-link-sent' && (
                <div className="auth-status" role="status">
                    Tautan verifikasi baru telah dikirim ke alamat email Anda.
                </div>
            )}

            <form className="auth-form" onSubmit={submit}>
                <div className="auth-actions">
                    <PrimaryButton
                        className="auth-submit"
                        disabled={processing}
                    >
                        {processing
                            ? 'Mengirim...'
                            : 'Kirim ulang email verifikasi'}
                    </PrimaryButton>

                    <Link
                        href={route('logout')}
                        method="post"
                        as="button"
                        className="auth-link"
                    >
                        Keluar
                    </Link>
                </div>
            </form>
        </GuestLayout>
    );
}
