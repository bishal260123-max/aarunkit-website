<?php
/**
 * Aqua Shield Solutions - Email Inquiry Handler
 * Designed for Hostinger (PHP)
 */

// Error reporting for debugging - comment out in absolute production
error_reporting(E_ALL);
ini_set('display_errors', 1);

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");
header("Content-Type: application/json");

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $json = file_get_contents('php://input');
    $data = json_decode($json, true);

    if (!$data) {
        echo json_encode(["success" => false, "message" => "Invalid JSON input"]);
        exit;
    }

    $name = htmlspecialchars($data['name'] ?? 'Not specified');
    $email = htmlspecialchars($data['email'] ?? 'Not specified');
    $phone = htmlspecialchars($data['phone'] ?? 'Not specified');
    $need = htmlspecialchars($data['need'] ?? 'Not specified');
    $message = htmlspecialchars($data['message'] ?? 'No message');

    // CONFIGURATION
    $to = "bishal260123@gmail.com"; 
    $subject = "AQUA SHIELD: New Inquiry from $name ($need)";
    
    $email_content = "
    <html>
    <head>
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; }
        .header { background: #0c1a2c; color: #ffffff; padding: 30px; text-align: center; }
        .content { padding: 30px; }
        .field { margin-bottom: 20px; }
        .label { font-weight: bold; font-size: 10px; color: #64748b; text-transform: uppercase; letter-spacing: 0.1em; display: block; margin-bottom: 4px; }
        .value { font-size: 16px; color: #0c1a2c; }
        .message-box { background: #f8fafc; padding: 20px; border-left: 4px solid #3b82f6; margin-top: 10px; }
        .footer { background: #f1f5f9; padding: 20px; text-align: center; font-size: 11px; color: #94a3b8; }
    </style>
    </head>
    <body>
    <div class='container'>
        <div class='header'>
            <h1 style='margin:0; font-size: 24px; letter-spacing: -0.02em;'>Aqua Shield Solutions</h1>
            <p style='margin:10px 0 0; font-size: 12px; opacity:0.6; text-transform: uppercase; letter-spacing: 0.2em;'>Technical Concierge Service</p>
        </div>
        <div class='content'>
            <div class='field'>
                <span class='label'>Client Identity</span>
                <span class='value'>$name</span>
            </div>
            <div class='field'>
                <span class='label'>Contact Coordinates</span>
                <span class='value'>Email: $email | Phone: $phone</span>
            </div>
            <div class='field'>
                <span class='label'>Functional Service Required</span>
                <span class='value' style='color: #2563eb; font-weight: 700;'>$need</span>
            </div>
            <div class='field'>
                <span class='label'>Project Brief / Intent</span>
                <div class='message-box'>" . nl2br($message) . "</div>
            </div>
        </div>
        <div class='footer'>
            &copy; " . date("Y") . " Aqua Shield Solutions Technical Hub. Received via Web Portal.
        </div>
    </div>
    </body>
    </html>
    ";

    $host = $_SERVER['HTTP_HOST'];
    $headers = [];
    $headers[] = 'MIME-Version: 1.0';
    $headers[] = 'Content-type: text/html; charset=UTF-8';
    $headers[] = 'From: Aqua Shield Web Portal <no-reply@' . $host . '>';
    $headers[] = 'Reply-To: ' . ($email !== 'Not specified' ? $email : $to);
    $headers[] = 'X-Mailer: PHP/' . phpversion();

    if (function_exists('mail')) {
        if (@mail($to, $subject, $email_content, implode("\r\n", $headers))) {
            echo json_encode(["success" => true, "message" => "Email notification transmitted successfully"]);
        } else {
            $error = error_get_last();
            echo json_encode([
                "success" => false, 
                "message" => "Server rejected the mail() command.",
                "debug" => $error ? $error['message'] : "Unknown mailing error"
            ]);
        }
    } else {
        echo json_encode(["success" => false, "message" => "PHP mail() function is disabled on this host."]);
    }
} else {
    echo json_encode(["success" => false, "message" => "Method not allowed"]);
}
?>
