<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class ContactController extends Controller
{
    public function send(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'contact' => 'required|string|max:255',
            'message' => 'required|string|max:5000',
        ]);

        try {
            $payload = [
                'from' => 'Projectly <onboarding@resend.dev>',
                'to' => ['projectly77@gmail.com'],
                'subject' => 'Pesan Baru dari ' . $validated['name'],
                'html' => $this->getEmailTemplate(
                    $validated['name'],
                    $validated['contact'],
                    $validated['message']
                ),
            ];

            // Kalau contact berupa email, jadikan Reply-To
            if (filter_var(
                $validated['contact'],
                FILTER_VALIDATE_EMAIL
            )) {
                $payload['reply_to'] = $validated['contact'];
            }

            $response = Http::withToken(
                config('services.resend.key')
            )
                ->acceptJson()
                ->withHeaders([
                    'User-Agent' => 'Projectly/1.0',
                ])
                ->post(
                    'https://api.resend.com/emails',
                    $payload
                );

            if ($response->successful()) {
                return response()->json([
                    'success' => true,
                    'message' => 'Pesan terkirim!'
                ]);
            }

            return response()->json([
                'error' => 'Gagal mengirim pesan',
                'details' => $response->json(),
            ], $response->status());

        } catch (\Throwable $e) {
            return response()->json([
                'error' => 'Terjadi kesalahan',
                'details' => $e->getMessage(),
            ], 500);
        }
    }

    private function getEmailTemplate($name, $contact, $message)
    {
        $name = htmlspecialchars($name);
        $contact = htmlspecialchars($contact);
        $message = nl2br(htmlspecialchars($message));

        return <<<HTML
        <!DOCTYPE html>
        <html>
        <body style="font-family: Arial, sans-serif; background:#f5f6f8; padding:30px;">
            <div style="
                max-width:600px;
                margin:auto;
                background:#ffffff;
                padding:30px;
                border-radius:16px;
            ">
                <h2 style="color:#1c2a51;">
                    Pesan Baru dari Projectly
                </h2>

                <p>
                    Ada pesan baru yang masuk melalui website Projectly.
                </p>

                <p>
                    <strong>Nama:</strong><br>
                    {$name}
                </p>

                <p>
                    <strong>Email / WhatsApp:</strong><br>
                    {$contact}
                </p>

                <p>
                    <strong>Pesan:</strong><br>
                    {$message}
                </p>
            </div>
        </body>
        </html>
        HTML;
    }
}