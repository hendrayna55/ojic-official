import '../css/app.css';
import './bootstrap';

import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';
import AlertViewport from './Components/AlertViewport';
import ThemeToggle from './Components/ThemeToggle';
import { AlertProvider } from './Contexts/AlertContext';
import { ThemeProvider } from './Contexts/ThemeContext';
import { LanguageProvider } from './Pages/FrontEnd/Contexts/LanguageContext';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';
const pages = import.meta.glob([
    './Pages/**/*.jsx',
    '!./Pages/FrontEnd/Contexts/**/*.jsx',
    '!./Pages/FrontEnd/**/components/**/*.jsx',
]);

createInertiaApp({
    title: (title) => `${title} - ${appName}`,
    resolve: (name) =>
        resolvePageComponent(
            `./Pages/${name}.jsx`,
            pages,
        ),
    setup({ el, App, props }) {
        const root = createRoot(el);

        root.render(
            <LanguageProvider>
                <AlertProvider>
                    <ThemeProvider>
                        <>
                            <App {...props} />
                            <ThemeToggle />
                            <AlertViewport />
                        </>
                    </ThemeProvider>
                </AlertProvider>
            </LanguageProvider>,
        );
    },
    progress: {
        color: '#4B5563',
    },
});
