<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    
    <link rel="icon" type="image/png" href="/images/4.png">
    
    <meta name="description" content="Projectly — A design studio crafting thoughtful digital products. Design, development, and strategy.">
    <meta name="theme-color" content="#1c2a51">

    <title>Projectly</title>

    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.jsx'])
</head>
<body class="bg-white">
    <div id="app"></div>
</body>
</html>