<!DOCTYPE html>
<html>
<head>
	<meta http-equiv="content-type" content="text/html; charset=utf-8"/>
	<title></title>
	<meta name="generator" content="LibreOffice 7.3.7.2 (Linux)"/>
	<meta name="created" content="2026-12-21T21:06:30.494047385"/>
	<meta name="changed" content="2026-12-21T21:13:41.598550005"/>
	<style type="text/css">
		@page { size: 8.5in 11in; margin: 0.79in }
		p { line-height: 115%; margin-bottom: 0.1in; background: transparent }
		a:link { color: #000080; text-decoration: underline }
		a:visited { color: #800000; text-decoration: underline }
	</style>
</head>
<body lang="en-US" link="#000080" vlink="#800000" dir="ltr"><p style="line-height: 100%; margin-bottom: 0in">
self.addEventListener(&quot;install&quot;, (event) =&gt; {</p>
<p style="line-height: 100%; margin-bottom: 0in"> 
self.skipWaiting();</p>
<p style="line-height: 100%; margin-bottom: 0in">});</p>
<p style="line-height: 100%; margin-bottom: 0in"><br/>

</p>
<p style="line-height: 100%; margin-bottom: 0in">self.addEventListener(&quot;activate&quot;,
(event) =&gt; {</p>
<p style="line-height: 100%; margin-bottom: 0in"> 
event.waitUntil(self.clients.claim());</p>
<p style="line-height: 100%; margin-bottom: 0in">});</p>
<p style="line-height: 100%; margin-bottom: 0in"><br/>

</p>
<p style="line-height: 100%; margin-bottom: 0in">self.addEventListener(&quot;fetch&quot;,
(event) =&gt; {</p>
<p style="line-height: 100%; margin-bottom: 0in"> 
event.respondWith(fetch(event.request).catch(() =&gt; new
Response(&quot;Offline&quot;)));</p>
<p style="line-height: 100%; margin-bottom: 0in">});</p>
</body>
</html>