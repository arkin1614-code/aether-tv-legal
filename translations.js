window.AETHER_TRANSLATIONS = {};

AETHER_TRANSLATIONS.zh = {
  title: "隐私政策 – Aether TV",
  html: `
<h1>隐私政策</h1>
<p class="updated">Aether TV · 最后更新：2026年6月13日</p>

<p>本隐私政策说明 Aether TV（&ldquo;本应用&rdquo;、&ldquo;我们&rdquo;）在您使用我们的移动应用程序时如何处理信息。Aether TV 是一款用于控制 Apple TV 设备的独立第三方遥控器应用，与 Apple Inc. 无任何关联、授权或赞助关系。</p>

<h2>1. 摘要</h2>
<ul>
  <li>我们<strong>不</strong>要求您创建账号。</li>
  <li>我们<strong>不</strong>出售您的个人信息。</li>
  <li>Apple TV 的配对凭据<strong>仅存储在您的设备上</strong>（iOS Keychain / Android Keystore），永远不会传输到我们这里。</li>
  <li>与 Apple TV 的所有通信都<strong>通过您的本地网络直接进行</strong>，不经过任何远程服务器。</li>
  <li>我们使用 Firebase（Crashlytics 和 Analytics）和 RevenueCat 来保持应用稳定并管理订阅。</li>
</ul>

<h2>2. 我们收集的信息</h2>

<h3>2.1 仅存储在您设备上的信息</h3>
<p>本应用将 Apple TV 配对凭据（在 Pair-Setup 期间协商的长期 Ed25519 密钥）存储在操作系统的安全存储中（iOS Keychain 或 Android Keystore）。这些凭据永远不会离开您的设备，我们无法访问。</p>

<h3>2.2 第三方 SDK 自动收集的信息</h3>
<p>为了运行、改进并通过本应用变现，我们集成了以下第三方 SDK：</p>
<table>
  <thead>
    <tr><th>提供方</th><th>用途</th><th>数据类别</th></tr>
  </thead>
  <tbody>
    <tr><td>Google Firebase Crashlytics</td><td>崩溃诊断</td><td>崩溃堆栈、设备型号、系统版本、应用版本、安装 ID</td></tr>
    <tr><td>Google Firebase Analytics</td><td>使用分析（汇总）</td><td>匿名应用事件、设备型号、系统版本、国家、语言、IP 地址（截断）</td></tr>
    <tr><td>RevenueCat</td><td>订阅管理</td><td>匿名用户 ID、购买凭证、权限状态</td></tr>
    <tr><td>Google Play Billing</td><td>应用内购买</td><td>购买令牌（与 Google 账号关联，由 Google 处理）</td></tr>
  </tbody>
</table>
<p>这些服务可能依据其自身的隐私政策处理您的数据：<a href="https://firebase.google.com/support/privacy">Firebase</a>、<a href="https://www.revenuecat.com/privacy">RevenueCat</a>、<a href="https://policies.google.com/privacy">Google Play</a>。</p>

<h3>2.3 我们不会收集的信息</h3>
<ul>
  <li>您的姓名、电子邮件地址或电话号码。</li>
  <li>您的精确或大致位置。</li>
  <li>您的通讯录、照片、麦克风或相机数据。</li>
  <li>除应用运行所需之外的本地网络设备标识符（即您明确配对的 Apple TV 地址）。</li>
</ul>

<h2>3. 我们如何使用信息</h2>
<ul>
  <li>提供应用的核心功能（控制已配对的 Apple TV）。</li>
  <li>诊断崩溃并提升稳定性。</li>
  <li>了解汇总的使用模式以确定功能优先级。</li>
  <li>管理应用内订阅与权限。</li>
</ul>
<p>我们<strong>不</strong>会将您的信息用于广告、用户画像或任何可能对您产生法律或类似重大影响的自动化决策。</p>

<h2>4. 本地网络访问</h2>
<p>本应用使用您的本地 Wi-Fi 网络通过 mDNS 发现 Apple TV 设备，并使用 Apple 的 Companion 协议与其通信。该通信严格点对点进行，不经过我们的服务器（针对此功能我们不运行任何后端服务器）。</p>

<h2>5. 数据共享</h2>
<p>我们不会出于第三方自身的营销目的而出售、出租或共享您的个人信息。我们仅将数据共享给 2.2 节列出的服务提供方，且仅限于其代表我们提供服务所需。</p>

<h2>6. 数据保留</h2>
<ul>
  <li><strong>设备端配对凭据</strong>：在您于应用中移除已配对的 Apple TV 或卸载应用之前一直保留。</li>
  <li><strong>崩溃与分析数据</strong>：按 Firebase 默认保留期保留（Analytics 最多 14 个月；Crashlytics 约 90 天）。</li>
  <li><strong>订阅记录</strong>：在 Google Play 和适用的会计法律要求的期限内保留。</li>
</ul>

<h2>7. 您的权利</h2>
<p>根据您所在地区的法律（例如欧盟 GDPR、加州 CCPA），您可能享有以下权利：</p>
<ul>
  <li>访问我们持有的关于您的个人数据。</li>
  <li>请求更正或删除您的数据。</li>
  <li>反对或限制特定处理。</li>
  <li>随时撤回同意（例如卸载本应用）。</li>
</ul>
<p>如需行使这些权利，请通过下方电子邮件地址联系我们。如需删除与您设备关联的分析与崩溃数据，请发送邮件并以&ldquo;Data Deletion Request&rdquo;为主题，我们将在 30 天内处理。</p>

<h2>8. 儿童隐私</h2>
<p>Aether TV 并非面向 13 岁以下儿童（或您所在地区的等效最低年龄）。我们不会有意收集儿童的个人信息。如果您认为某位儿童向我们提供了个人信息，请联系我们，我们将予以删除。</p>

<h2>9. 安全</h2>
<p>本应用与您的 Apple TV 之间的所有通信均采用 ChaCha20-Poly1305 端到端加密，密钥通过 Pair-Setup（SRP-6a）和 Pair-Verify（Curve25519 ECDH + Ed25519）派生。与第三方服务（Firebase、RevenueCat、Google Play）的通信使用 TLS 加密传输。</p>

<h2>10. 国际数据传输</h2>
<p>我们的第三方处理方（Google、RevenueCat）可能在美国或其他国家/地区处理数据。在法律要求的情况下，这些提供方依赖标准合同条款或同等保障措施进行跨境传输。</p>

<h2>11. 本政策的变更</h2>
<p>我们可能不时更新本隐私政策。更新时，我们将修改本页顶部的&ldquo;最后更新&rdquo;日期。重大变更将在应用内或 Google Play 商品详情页中突出显示。</p>

<h2>12. 联系方式</h2>
<p>如果您对本隐私政策或我们处理数据的方式有任何疑问，请联系我们：<a href="mailto:arkin1614@gmail.com">arkin1614@gmail.com</a></p>

<footer class="legal">&copy; 2026 Aether TV。Aether TV 与 Apple Inc. 无关联。&ldquo;Apple TV&rdquo; 和 &ldquo;tvOS&rdquo; 是 Apple Inc. 在美国和其他国家/地区注册的商标。</footer>
`
};

AETHER_TRANSLATIONS.zh_TW = {
  title: "隱私政策 – Aether TV",
  html: `
<h1>隱私政策</h1>
<p class="updated">Aether TV · 最後更新：2026 年 6 月 13 日</p>

<p>本隱私政策說明 Aether TV（&ldquo;本應用程式&rdquo;、&ldquo;我們&rdquo;）在您使用我們的行動應用程式時如何處理資訊。Aether TV 是用於控制 Apple TV 裝置的獨立第三方遙控器應用程式，與 Apple Inc. 並無任何關聯、授權或贊助關係。</p>

<h2>1. 摘要</h2>
<ul>
  <li>我們<strong>不</strong>要求您建立帳號。</li>
  <li>我們<strong>不</strong>出售您的個人資訊。</li>
  <li>Apple TV 的配對憑證<strong>僅儲存在您的裝置上</strong>（iOS Keychain / Android Keystore），永遠不會傳輸給我們。</li>
  <li>與 Apple TV 的所有通訊皆<strong>透過您的本地網路直接進行</strong>，不經過任何遠端伺服器。</li>
  <li>我們使用 Firebase（Crashlytics 與 Analytics）以及 RevenueCat 來維持應用程式穩定並管理訂閱。</li>
</ul>

<h2>2. 我們收集的資訊</h2>

<h3>2.1 僅儲存在您裝置上的資訊</h3>
<p>本應用程式將 Apple TV 配對憑證（於 Pair-Setup 期間協商的長期 Ed25519 金鑰）儲存在作業系統的安全儲存空間中（iOS Keychain 或 Android Keystore）。這些憑證永遠不會離開您的裝置，我們無法存取。</p>

<h3>2.2 第三方 SDK 自動收集的資訊</h3>
<p>為了營運、改進並透過本應用程式變現，我們整合了下列第三方 SDK：</p>
<table>
  <thead>
    <tr><th>提供方</th><th>用途</th><th>資料類別</th></tr>
  </thead>
  <tbody>
    <tr><td>Google Firebase Crashlytics</td><td>當機診斷</td><td>當機堆疊、裝置型號、系統版本、應用程式版本、安裝 ID</td></tr>
    <tr><td>Google Firebase Analytics</td><td>使用分析（彙總）</td><td>匿名應用程式事件、裝置型號、系統版本、國家、語言、IP 位址（截斷）</td></tr>
    <tr><td>RevenueCat</td><td>訂閱管理</td><td>匿名使用者 ID、購買收據、權限狀態</td></tr>
    <tr><td>Google Play Billing</td><td>應用程式內購</td><td>購買權杖（與 Google 帳號關聯，由 Google 處理）</td></tr>
  </tbody>
</table>
<p>這些服務可能依其自身的隱私政策處理您的資料：<a href="https://firebase.google.com/support/privacy">Firebase</a>、<a href="https://www.revenuecat.com/privacy">RevenueCat</a>、<a href="https://policies.google.com/privacy">Google Play</a>。</p>

<h3>2.3 我們不會收集的資訊</h3>
<ul>
  <li>您的姓名、電子郵件地址或電話號碼。</li>
  <li>您的精確或大致位置。</li>
  <li>您的通訊錄、照片、麥克風或相機資料。</li>
  <li>除應用程式運行所需之外的本地網路裝置識別碼（即您明確配對的 Apple TV 位址）。</li>
</ul>

<h2>3. 我們如何使用資訊</h2>
<ul>
  <li>提供本應用程式的核心功能（控制已配對的 Apple TV）。</li>
  <li>診斷當機並提升穩定性。</li>
  <li>了解彙總的使用模式並排定功能優先順序。</li>
  <li>管理應用程式內訂閱與權限。</li>
</ul>
<p>我們<strong>不會</strong>將您的資訊用於廣告、使用者剖析，或任何會對您產生法律或類似重大影響的自動化決策。</p>

<h2>4. 本地網路存取</h2>
<p>本應用程式使用您的本地 Wi-Fi 網路透過 mDNS 搜尋 Apple TV 裝置，並使用 Apple 的 Companion 通訊協定與其通訊。此通訊嚴格採用點對點方式，不會經過我們的伺服器（針對此功能我們未架設任何後端伺服器）。</p>

<h2>5. 資料分享</h2>
<p>我們不會為了第三方自身的行銷目的而出售、出租或分享您的個人資訊。我們僅將資料分享給 2.2 節列出的服務提供方，且僅限於其代表我們提供服務所需。</p>

<h2>6. 資料保留</h2>
<ul>
  <li><strong>裝置端配對憑證</strong>：在您於應用程式中移除已配對的 Apple TV 或解除安裝應用程式之前持續保留。</li>
  <li><strong>當機與分析資料</strong>：依 Firebase 預設保留期保留（Analytics 最多 14 個月；Crashlytics 約 90 天）。</li>
  <li><strong>訂閱記錄</strong>：在 Google Play 與適用會計法規要求的期間內保留。</li>
</ul>

<h2>7. 您的權利</h2>
<p>視您所在的司法管轄區（例如歐盟 GDPR、加州 CCPA），您可能享有以下權利：</p>
<ul>
  <li>存取我們持有關於您的個人資料。</li>
  <li>要求更正或刪除您的資料。</li>
  <li>反對或限制特定處理。</li>
  <li>隨時撤回同意（例如解除安裝本應用程式）。</li>
</ul>
<p>欲行使這些權利，請透過下方電子郵件地址聯絡我們。如欲刪除與您裝置關聯的分析與當機資料，請以&ldquo;Data Deletion Request&rdquo;為主旨寄信，我們將在 30 天內處理。</p>

<h2>8. 兒童隱私</h2>
<p>Aether TV 並非針對 13 歲以下兒童（或您所在地區的同等最低年齡）。我們不會故意收集兒童的個人資訊。若您認為某位兒童曾向我們提供個人資訊，請與我們聯絡，我們將予以刪除。</p>

<h2>9. 安全</h2>
<p>本應用程式與您的 Apple TV 之間的所有通訊皆採用 ChaCha20-Poly1305 端對端加密，金鑰透過 Pair-Setup（SRP-6a）與 Pair-Verify（Curve25519 ECDH + Ed25519）衍生。與第三方服務（Firebase、RevenueCat、Google Play）的通訊使用 TLS 加密傳輸。</p>

<h2>10. 國際資料傳輸</h2>
<p>我們的第三方處理方（Google、RevenueCat）可能於美國或其他國家／地區處理資料。在法律有要求時，這些提供方會依靠標準契約條款或同等保障措施進行跨境傳輸。</p>

<h2>11. 本政策的變更</h2>
<p>我們可能不時更新本隱私政策。更新時，我們會修訂本頁頂部的&ldquo;最後更新&rdquo;日期。重大變更將於應用程式內或 Google Play 商品頁面明顯標示。</p>

<h2>12. 聯絡方式</h2>
<p>若您對本隱私政策或我們處理資料的方式有任何疑問，請與我們聯絡：<a href="mailto:arkin1614@gmail.com">arkin1614@gmail.com</a></p>

<footer class="legal">&copy; 2026 Aether TV。Aether TV 與 Apple Inc. 無關聯。&ldquo;Apple TV&rdquo; 與 &ldquo;tvOS&rdquo; 為 Apple Inc. 在美國及其他國家／地區註冊的商標。</footer>
`
};

AETHER_TRANSLATIONS.ja = {
  title: "プライバシーポリシー – Aether TV",
  html: `
<h1>プライバシーポリシー</h1>
<p class="updated">Aether TV · 最終更新日：2026年6月13日</p>

<p>本プライバシーポリシーは、Aether TV（&ldquo;本アプリ&rdquo;、&ldquo;当社&rdquo;）がモバイルアプリケーションのご利用時にどのように情報を取り扱うかについて説明します。Aether TV は Apple TV デバイス向けの独立した第三者製リモコンアプリであり、Apple Inc. との提携、推奨、後援関係はありません。</p>

<h2>1. 概要</h2>
<ul>
  <li>アカウント作成は<strong>必要ありません</strong>。</li>
  <li>お客様の個人情報を<strong>販売することはありません</strong>。</li>
  <li>Apple TV のペアリング資格情報は<strong>お客様の端末内のみ</strong>に保存され（iOS Keychain / Android Keystore）、当社に送信されることはありません。</li>
  <li>Apple TV との通信はすべて<strong>ローカルネットワーク上で直接行われ</strong>、リモートサーバーを経由しません。</li>
  <li>アプリの安定性維持とサブスクリプション管理のために Firebase（Crashlytics と Analytics）および RevenueCat を使用しています。</li>
</ul>

<h2>2. 収集する情報</h2>

<h3>2.1 お客様の端末にのみ保存される情報</h3>
<p>本アプリは Apple TV のペアリング資格情報（Pair-Setup 時に取り決めた長期 Ed25519 鍵）を OS のセキュアストレージ（iOS Keychain または Android Keystore）に保存します。これらの資格情報は端末から外部に出ることはなく、当社からアクセスすることもできません。</p>

<h3>2.2 第三者 SDK が自動的に収集する情報</h3>
<p>本アプリの運用、改善、および収益化のため、以下の第三者 SDK を統合しています：</p>
<table>
  <thead>
    <tr><th>提供元</th><th>目的</th><th>データの種類</th></tr>
  </thead>
  <tbody>
    <tr><td>Google Firebase Crashlytics</td><td>クラッシュ診断</td><td>クラッシュスタックトレース、端末モデル、OS バージョン、アプリバージョン、インストール ID</td></tr>
    <tr><td>Google Firebase Analytics</td><td>利用分析（集計）</td><td>匿名のアプリイベント、端末モデル、OS バージョン、国、言語、IP アドレス（切り捨て済み）</td></tr>
    <tr><td>RevenueCat</td><td>サブスクリプション管理</td><td>匿名ユーザー ID、購入レシート、エンタイトルメントステータス</td></tr>
    <tr><td>Google Play Billing</td><td>アプリ内課金</td><td>購入トークン（Google アカウントに紐付き、Google が処理）</td></tr>
  </tbody>
</table>
<p>これらのサービスは、それぞれのプライバシーポリシーに従ってお客様のデータを処理する場合があります：<a href="https://firebase.google.com/support/privacy">Firebase</a>、<a href="https://www.revenuecat.com/privacy">RevenueCat</a>、<a href="https://policies.google.com/privacy">Google Play</a>。</p>

<h3>2.3 収集しない情報</h3>
<ul>
  <li>お名前、メールアドレス、電話番号。</li>
  <li>正確なまたは大まかな位置情報。</li>
  <li>連絡先、写真、マイク、カメラのデータ。</li>
  <li>アプリの動作に必要な範囲（明示的にペアリングした Apple TV のアドレス）を超えるローカルネットワーク機器の識別子。</li>
</ul>

<h2>3. 情報の利用目的</h2>
<ul>
  <li>本アプリの中核機能（ペアリング済み Apple TV の操作）の提供。</li>
  <li>クラッシュの診断と安定性の向上。</li>
  <li>利用傾向の集計把握による機能優先順位の決定。</li>
  <li>アプリ内サブスクリプションおよびエンタイトルメントの管理。</li>
</ul>
<p>当社は、お客様の情報を広告、プロファイリング、または法的もしくは同等に重大な影響を及ぼす自動意思決定に<strong>使用しません</strong>。</p>

<h2>4. ローカルネットワークアクセス</h2>
<p>本アプリは、ローカル Wi-Fi ネットワークを使用して mDNS により Apple TV デバイスを検出し、Apple の Companion プロトコルで通信します。この通信は厳密にピアツーピアで行われ、当社のサーバーを経由することはありません（当該機能のためのバックエンドサーバーは運用していません）。</p>

<h2>5. データの共有</h2>
<p>当社は、第三者自身のマーケティング目的でお客様の個人情報を販売、貸与、共有することはありません。データは、2.2 節に列挙したサービス提供者が当社の代理として業務を遂行するためにのみ共有します。</p>

<h2>6. データの保存期間</h2>
<ul>
  <li><strong>端末内のペアリング資格情報</strong>：アプリ内でペアリング済み Apple TV を削除するか、アプリをアンインストールするまで保存されます。</li>
  <li><strong>クラッシュおよび分析データ</strong>：Firebase の既定保存期間に従います（Analytics は最長 14 か月、Crashlytics は約 90 日）。</li>
  <li><strong>サブスクリプション記録</strong>：Google Play および適用される会計法令で求められる期間保存します。</li>
</ul>

<h2>7. お客様の権利</h2>
<p>お住まいの地域の法律（例：EU の GDPR、カリフォルニア州の CCPA）に応じて、お客様には以下の権利が認められる場合があります：</p>
<ul>
  <li>当社が保有するお客様の個人データへのアクセス。</li>
  <li>データの訂正または削除の請求。</li>
  <li>特定の処理への異議または制限。</li>
  <li>いつでも同意を撤回する権利（例：本アプリのアンインストール）。</li>
</ul>
<p>これらの権利を行使するには、下記のメールアドレスまでご連絡ください。お客様の端末に関連する分析・クラッシュデータの削除をご希望の場合は、件名を&ldquo;Data Deletion Request&rdquo;としてメールを送信してください。30 日以内に対応いたします。</p>

<h2>8. 子どものプライバシー</h2>
<p>Aether TV は 13 歳未満（またはお住まいの地域の同等の最低年齢）の子どもを対象としていません。当社は子どもから個人情報を意図的に収集することはありません。子どもが当社に個人情報を提供したと思われる場合は、ご連絡いただければ削除いたします。</p>

<h2>9. セキュリティ</h2>
<p>本アプリとお客様の Apple TV 間のすべての通信は、Pair-Setup（SRP-6a）と Pair-Verify（Curve25519 ECDH + Ed25519）で導出した鍵を用いた ChaCha20-Poly1305 によるエンドツーエンド暗号化で保護されています。第三者サービス（Firebase、RevenueCat、Google Play）との通信は TLS により転送時に暗号化されます。</p>

<h2>10. 国際的なデータ移転</h2>
<p>当社の第三者処理者（Google、RevenueCat）は、米国またはその他の国でデータを処理する場合があります。法律で要求される場合、これらの提供者は標準契約条項または同等の保護措置に基づき越境移転を行います。</p>

<h2>11. 本ポリシーの変更</h2>
<p>本プライバシーポリシーは随時更新されることがあります。更新時は本ページ上部の&ldquo;最終更新日&rdquo;を改訂します。重要な変更はアプリ内または Google Play のストア掲載情報で明示します。</p>

<h2>12. お問い合わせ</h2>
<p>本プライバシーポリシーまたはデータの取り扱いに関するご質問は、以下までご連絡ください：<a href="mailto:arkin1614@gmail.com">arkin1614@gmail.com</a></p>

<footer class="legal">&copy; 2026 Aether TV. Aether TV は Apple Inc. と関係ありません。&ldquo;Apple TV&rdquo; および &ldquo;tvOS&rdquo; は Apple Inc. が米国およびその他の国で登録した商標です。</footer>
`
};

AETHER_TRANSLATIONS.ko = {
  title: "개인정보 처리방침 – Aether TV",
  html: `
<h1>개인정보 처리방침</h1>
<p class="updated">Aether TV · 최종 업데이트: 2026년 6월 13일</p>

<p>본 개인정보 처리방침은 Aether TV(&ldquo;본 앱&rdquo;, &ldquo;당사&rdquo;)가 모바일 애플리케이션 사용 시 정보를 어떻게 처리하는지 설명합니다. Aether TV는 Apple TV 기기를 제어하기 위한 독립적인 제3자 리모컨 앱이며, Apple Inc.와 제휴, 보증 또는 후원 관계가 없습니다.</p>

<h2>1. 요약</h2>
<ul>
  <li>계정 생성은 <strong>필요하지 않습니다</strong>.</li>
  <li>당사는 귀하의 개인정보를 <strong>판매하지 않습니다</strong>.</li>
  <li>Apple TV 페어링 자격 증명은 <strong>귀하의 기기 내에만 저장</strong>되며(iOS Keychain / Android Keystore) 당사로 전송되지 않습니다.</li>
  <li>Apple TV와의 모든 통신은 <strong>로컬 네트워크를 통해 직접 이루어지며</strong> 원격 서버를 거치지 않습니다.</li>
  <li>앱의 안정성과 구독 관리를 위해 Firebase(Crashlytics 및 Analytics)와 RevenueCat을 사용합니다.</li>
</ul>

<h2>2. 수집하는 정보</h2>

<h3>2.1 귀하의 기기에만 저장되는 정보</h3>
<p>본 앱은 Apple TV 페어링 자격 증명(Pair-Setup 중에 협상한 장기 Ed25519 키)을 운영 체제의 보안 저장소(iOS Keychain 또는 Android Keystore)에 저장합니다. 이러한 자격 증명은 귀하의 기기를 떠나지 않으며 당사가 접근할 수 없습니다.</p>

<h3>2.2 제3자 SDK가 자동으로 수집하는 정보</h3>
<p>앱의 운영, 개선 및 수익화를 위해 다음 제3자 SDK를 통합합니다:</p>
<table>
  <thead>
    <tr><th>제공자</th><th>목적</th><th>데이터 종류</th></tr>
  </thead>
  <tbody>
    <tr><td>Google Firebase Crashlytics</td><td>크래시 진단</td><td>크래시 스택 트레이스, 기기 모델, OS 버전, 앱 버전, 설치 ID</td></tr>
    <tr><td>Google Firebase Analytics</td><td>사용 분석(집계)</td><td>익명 앱 이벤트, 기기 모델, OS 버전, 국가, 언어, IP 주소(잘림)</td></tr>
    <tr><td>RevenueCat</td><td>구독 관리</td><td>익명 사용자 ID, 구매 영수증, 자격 상태</td></tr>
    <tr><td>Google Play Billing</td><td>앱 내 결제</td><td>구매 토큰(Google 계정 연계, Google이 처리)</td></tr>
  </tbody>
</table>
<p>이러한 서비스는 자체 개인정보 처리방침에 따라 귀하의 데이터를 처리할 수 있습니다: <a href="https://firebase.google.com/support/privacy">Firebase</a>, <a href="https://www.revenuecat.com/privacy">RevenueCat</a>, <a href="https://policies.google.com/privacy">Google Play</a>.</p>

<h3>2.3 수집하지 않는 정보</h3>
<ul>
  <li>귀하의 이름, 이메일 주소, 전화번호.</li>
  <li>정확하거나 대략적인 위치.</li>
  <li>연락처, 사진, 마이크, 카메라 데이터.</li>
  <li>앱 동작에 필요한 범위(명시적으로 페어링한 Apple TV 주소)를 넘어서는 로컬 네트워크 기기 식별자.</li>
</ul>

<h2>3. 정보 사용 방법</h2>
<ul>
  <li>앱의 핵심 기능 제공(페어링된 Apple TV 제어).</li>
  <li>크래시 진단 및 안정성 개선.</li>
  <li>집계된 사용 패턴 파악 및 기능 우선순위 결정.</li>
  <li>앱 내 구독 및 자격 관리.</li>
</ul>
<p>당사는 귀하의 정보를 광고, 프로파일링, 또는 귀하에게 법적 또는 그에 준하는 중대한 영향을 미치는 자동화된 의사결정에 <strong>사용하지 않습니다</strong>.</p>

<h2>4. 로컬 네트워크 접근</h2>
<p>본 앱은 로컬 Wi-Fi 네트워크를 사용해 mDNS로 Apple TV 기기를 검색하고 Apple의 Companion 프로토콜로 통신합니다. 이 통신은 엄격히 P2P 방식으로 이루어지며 당사 서버를 거치지 않습니다(해당 기능을 위한 백엔드 서버를 운영하지 않습니다).</p>

<h2>5. 데이터 공유</h2>
<p>당사는 제3자의 자체 마케팅 목적으로 귀하의 개인정보를 판매, 임대 또는 공유하지 않습니다. 데이터는 2.2절에 나열된 서비스 제공자가 당사를 대신해 서비스를 수행하기 위해 필요한 범위 내에서만 공유합니다.</p>

<h2>6. 데이터 보관 기간</h2>
<ul>
  <li><strong>기기 내 페어링 자격 증명</strong>: 앱에서 페어링된 Apple TV를 제거하거나 앱을 제거할 때까지 보관됩니다.</li>
  <li><strong>크래시 및 분석 데이터</strong>: Firebase 기본 보관 기간에 따릅니다(Analytics 최대 14개월, Crashlytics 약 90일).</li>
  <li><strong>구독 기록</strong>: Google Play 및 관련 회계 법규에서 요구하는 기간 동안 보관합니다.</li>
</ul>

<h2>7. 귀하의 권리</h2>
<p>거주 지역의 법률(예: EU GDPR, 캘리포니아 CCPA)에 따라 다음과 같은 권리가 있을 수 있습니다:</p>
<ul>
  <li>당사가 보유한 귀하의 개인정보에 대한 접근.</li>
  <li>데이터의 정정 또는 삭제 요청.</li>
  <li>특정 처리에 대한 이의 제기 또는 제한.</li>
  <li>언제든지 동의 철회(예: 앱 제거).</li>
</ul>
<p>이러한 권리를 행사하려면 아래 이메일 주소로 문의해 주세요. 기기와 연결된 분석 및 크래시 데이터의 삭제를 요청하려면 제목을 &ldquo;Data Deletion Request&rdquo;로 하여 이메일을 보내 주시면 30일 이내에 처리하겠습니다.</p>

<h2>8. 아동 개인정보 보호</h2>
<p>Aether TV는 13세 미만(또는 거주 지역의 동등한 최저 연령) 아동을 대상으로 하지 않습니다. 당사는 아동의 개인정보를 고의로 수집하지 않습니다. 아동이 당사에 개인정보를 제공했다고 판단되면 연락해 주시기 바라며, 당사는 이를 삭제하겠습니다.</p>

<h2>9. 보안</h2>
<p>본 앱과 귀하의 Apple TV 간의 모든 통신은 Pair-Setup(SRP-6a) 및 Pair-Verify(Curve25519 ECDH + Ed25519)에서 파생된 키를 사용한 ChaCha20-Poly1305로 종단 간 암호화됩니다. 제3자 서비스(Firebase, RevenueCat, Google Play)와의 통신은 TLS로 전송 중 암호화됩니다.</p>

<h2>10. 국제 데이터 이전</h2>
<p>당사의 제3자 처리자(Google, RevenueCat)는 미국 또는 기타 국가에서 데이터를 처리할 수 있습니다. 법률에서 요구하는 경우 이러한 제공자는 표준 계약 조항 또는 동등한 안전 장치에 따라 국경 간 이전을 수행합니다.</p>

<h2>11. 본 정책의 변경</h2>
<p>당사는 본 개인정보 처리방침을 수시로 업데이트할 수 있습니다. 업데이트 시 본 페이지 상단의 &ldquo;최종 업데이트&rdquo; 날짜를 수정합니다. 중대한 변경 사항은 앱 내 또는 Google Play 스토어 등록에서 강조 표시됩니다.</p>

<h2>12. 문의</h2>
<p>본 개인정보 처리방침 또는 당사의 데이터 처리에 대해 문의가 있으시면 다음으로 연락해 주세요: <a href="mailto:arkin1614@gmail.com">arkin1614@gmail.com</a></p>

<footer class="legal">&copy; 2026 Aether TV. Aether TV는 Apple Inc.와 관련이 없습니다. &ldquo;Apple TV&rdquo;와 &ldquo;tvOS&rdquo;는 미국 및 기타 국가에 등록된 Apple Inc.의 상표입니다.</footer>
`
};

AETHER_TRANSLATIONS.es = {
  title: "Política de privacidad – Aether TV",
  html: `
<h1>Política de privacidad</h1>
<p class="updated">Aether TV · Última actualización: 13 de junio de 2026</p>

<p>Esta Política de privacidad describe cómo Aether TV (&ldquo;la App&rdquo;, &ldquo;nosotros&rdquo;) gestiona la información cuando utilizas nuestra aplicación móvil. Aether TV es una aplicación independiente de control remoto de terceros para dispositivos Apple TV y no está afiliada, respaldada ni patrocinada por Apple Inc.</p>

<h2>1. Resumen</h2>
<ul>
  <li><strong>No</strong> requerimos que crees una cuenta.</li>
  <li><strong>No</strong> vendemos tu información personal.</li>
  <li>Las credenciales de emparejamiento de tu Apple TV se guardan <strong>solo en tu dispositivo</strong> (iOS Keychain / Android Keystore) y nunca se nos transmiten.</li>
  <li>Toda la comunicación con tu Apple TV ocurre <strong>directamente a través de tu red local</strong>; no interviene ningún servidor remoto.</li>
  <li>Usamos Firebase (Crashlytics y Analytics) y RevenueCat para mantener la estabilidad de la app y gestionar las suscripciones.</li>
</ul>

<h2>2. Información que recopilamos</h2>

<h3>2.1 Información almacenada solo en tu dispositivo</h3>
<p>La App guarda las credenciales de emparejamiento del Apple TV (claves Ed25519 de larga duración negociadas durante Pair-Setup) en el almacenamiento seguro del sistema operativo (iOS Keychain o Android Keystore). Estas credenciales nunca salen de tu dispositivo y no son accesibles para nosotros.</p>

<h3>2.2 Información recopilada automáticamente por SDK de terceros</h3>
<p>Para operar, mejorar y monetizar la App integramos los siguientes SDK de terceros:</p>
<table>
  <thead>
    <tr><th>Proveedor</th><th>Finalidad</th><th>Categorías de datos</th></tr>
  </thead>
  <tbody>
    <tr><td>Google Firebase Crashlytics</td><td>Diagnóstico de fallos</td><td>Trazas de fallo, modelo del dispositivo, versión del SO, versión de la app, ID de instalación</td></tr>
    <tr><td>Google Firebase Analytics</td><td>Analítica de uso (agregada)</td><td>Eventos anónimos de la app, modelo del dispositivo, versión del SO, país, idioma, dirección IP (truncada)</td></tr>
    <tr><td>RevenueCat</td><td>Gestión de suscripciones</td><td>ID de usuario anónimo, recibos de compra, estado de la entitlement</td></tr>
    <tr><td>Google Play Billing</td><td>Compras dentro de la app</td><td>Tokens de compra (vinculados a la cuenta de Google; gestionados por Google)</td></tr>
  </tbody>
</table>
<p>Estos servicios pueden procesar tus datos según sus propias políticas de privacidad: <a href="https://firebase.google.com/support/privacy">Firebase</a>, <a href="https://www.revenuecat.com/privacy">RevenueCat</a>, <a href="https://policies.google.com/privacy">Google Play</a>.</p>

<h3>2.3 Información que NO recopilamos</h3>
<ul>
  <li>Tu nombre, correo electrónico o número de teléfono.</li>
  <li>Tu ubicación precisa o aproximada.</li>
  <li>Tus contactos, fotos, datos del micrófono o de la cámara.</li>
  <li>Identificadores de dispositivos en tu red local más allá de los necesarios para el funcionamiento de la App (es decir, las direcciones del Apple TV que emparejes explícitamente).</li>
</ul>

<h2>3. Cómo usamos la información</h2>
<ul>
  <li>Para ofrecer la funcionalidad principal de la App (controlar tu Apple TV emparejado).</li>
  <li>Para diagnosticar fallos y mejorar la estabilidad.</li>
  <li>Para comprender patrones de uso agregados y priorizar funciones.</li>
  <li>Para gestionar las suscripciones y entitlements dentro de la App.</li>
</ul>
<p><strong>No</strong> utilizamos tu información para publicidad, elaboración de perfiles ni decisiones automatizadas que produzcan efectos jurídicos o significativos comparables.</p>

<h2>4. Acceso a la red local</h2>
<p>La App usa tu red Wi-Fi local para descubrir dispositivos Apple TV mediante mDNS y comunicarse con ellos mediante el protocolo Companion de Apple. Esta comunicación es estrictamente peer-to-peer y nunca pasa por nuestros servidores (no operamos ningún servidor backend para esta funcionalidad).</p>

<h2>5. Compartir datos</h2>
<p>No vendemos, alquilamos ni compartimos tu información personal con terceros para sus propios fines de marketing. Solo compartimos datos con los proveedores listados en la sección 2.2, únicamente para que presten servicios en nuestro nombre.</p>

<h2>6. Conservación de datos</h2>
<ul>
  <li><strong>Credenciales de emparejamiento en el dispositivo</strong>: se conservan hasta que elimines el Apple TV emparejado en la App o desinstales la App.</li>
  <li><strong>Datos de fallos y analítica</strong>: se conservan según la retención por defecto de Firebase (hasta 14 meses en Analytics; ~90 días en Crashlytics).</li>
  <li><strong>Registros de suscripción</strong>: se conservan durante el tiempo exigido por Google Play y la legislación contable aplicable.</li>
</ul>

<h2>7. Tus derechos</h2>
<p>Dependiendo de tu jurisdicción (p. ej., GDPR en la UE, CCPA en California) puedes tener derecho a:</p>
<ul>
  <li>Acceder a los datos personales que mantenemos sobre ti.</li>
  <li>Solicitar la corrección o eliminación de tus datos.</li>
  <li>Oponerte a determinados tratamientos o restringirlos.</li>
  <li>Retirar tu consentimiento en cualquier momento (p. ej., desinstalando la App).</li>
</ul>
<p>Para ejercer estos derechos, contáctanos en el correo indicado más abajo. Para solicitar la eliminación de los datos de analítica y fallos asociados a tu dispositivo, envíanos un correo con el asunto &ldquo;Data Deletion Request&rdquo; y lo tramitaremos en un plazo de 30 días.</p>

<h2>8. Privacidad de los menores</h2>
<p>Aether TV no está dirigida a niños menores de 13 años (o la edad mínima equivalente en tu jurisdicción). No recopilamos conscientemente información personal de menores. Si crees que un niño nos ha proporcionado datos personales, contáctanos y los eliminaremos.</p>

<h2>9. Seguridad</h2>
<p>Toda la comunicación entre la App y tu Apple TV está cifrada de extremo a extremo con ChaCha20-Poly1305, usando claves derivadas mediante Pair-Setup (SRP-6a) y Pair-Verify (Curve25519 ECDH + Ed25519). La comunicación con servicios de terceros (Firebase, RevenueCat, Google Play) está cifrada en tránsito mediante TLS.</p>

<h2>10. Transferencias internacionales</h2>
<p>Nuestros procesadores de terceros (Google, RevenueCat) pueden procesar datos en Estados Unidos u otros países. Cuando la ley lo exige, estos proveedores se apoyan en cláusulas contractuales tipo o salvaguardas equivalentes para las transferencias internacionales.</p>

<h2>11. Cambios en esta política</h2>
<p>Podemos actualizar esta Política de privacidad de vez en cuando. Cuando lo hagamos, modificaremos la fecha de &ldquo;Última actualización&rdquo; en la parte superior de la página. Los cambios sustanciales se destacarán dentro de la App o en la ficha de Google Play.</p>

<h2>12. Contacto</h2>
<p>Si tienes preguntas sobre esta Política de privacidad o sobre cómo gestionamos tus datos, escríbenos a: <a href="mailto:arkin1614@gmail.com">arkin1614@gmail.com</a></p>

<footer class="legal">&copy; 2026 Aether TV. Aether TV no está afiliada a Apple Inc. &ldquo;Apple TV&rdquo; y &ldquo;tvOS&rdquo; son marcas comerciales de Apple Inc., registradas en EE. UU. y otros países.</footer>
`
};

AETHER_TRANSLATIONS.fr = {
  title: "Politique de confidentialité – Aether TV",
  html: `
<h1>Politique de confidentialité</h1>
<p class="updated">Aether TV · Dernière mise à jour : 13 juin 2026</p>

<p>La présente Politique de confidentialité décrit la manière dont Aether TV (&ldquo;l&rsquo;App&rdquo;, &ldquo;nous&rdquo;) traite les informations lorsque vous utilisez notre application mobile. Aether TV est une application indépendante de télécommande tierce pour les appareils Apple TV et n&rsquo;est ni affiliée, ni approuvée, ni parrainée par Apple Inc.</p>

<h2>1. Résumé</h2>
<ul>
  <li>Nous ne <strong>vous demandons pas</strong> de créer un compte.</li>
  <li>Nous ne <strong>vendons pas</strong> vos informations personnelles.</li>
  <li>Les identifiants d&rsquo;appairage de votre Apple TV sont stockés <strong>uniquement sur votre appareil</strong> (iOS Keychain / Android Keystore) et ne nous sont jamais transmis.</li>
  <li>Toutes les communications avec votre Apple TV passent <strong>directement par votre réseau local</strong> ; aucun serveur distant n&rsquo;intervient.</li>
  <li>Nous utilisons Firebase (Crashlytics et Analytics) et RevenueCat pour assurer la stabilité de l&rsquo;app et gérer les abonnements.</li>
</ul>

<h2>2. Informations que nous collectons</h2>

<h3>2.1 Informations stockées uniquement sur votre appareil</h3>
<p>L&rsquo;App stocke les identifiants d&rsquo;appairage de l&rsquo;Apple TV (clés Ed25519 à long terme négociées pendant Pair-Setup) dans le stockage sécurisé du système d&rsquo;exploitation (iOS Keychain ou Android Keystore). Ces identifiants ne quittent jamais votre appareil et ne nous sont pas accessibles.</p>

<h3>2.2 Informations collectées automatiquement par des SDK tiers</h3>
<p>Pour exploiter, améliorer et monétiser l&rsquo;App, nous intégrons les SDK tiers suivants :</p>
<table>
  <thead>
    <tr><th>Fournisseur</th><th>Finalité</th><th>Catégories de données</th></tr>
  </thead>
  <tbody>
    <tr><td>Google Firebase Crashlytics</td><td>Diagnostic des plantages</td><td>Traces de pile, modèle d&rsquo;appareil, version du système, version de l&rsquo;app, ID d&rsquo;installation</td></tr>
    <tr><td>Google Firebase Analytics</td><td>Analyse d&rsquo;usage (agrégée)</td><td>Événements anonymes, modèle d&rsquo;appareil, version du système, pays, langue, adresse IP (tronquée)</td></tr>
    <tr><td>RevenueCat</td><td>Gestion des abonnements</td><td>ID utilisateur anonyme, reçus d&rsquo;achat, état des droits</td></tr>
    <tr><td>Google Play Billing</td><td>Achats intégrés</td><td>Jetons d&rsquo;achat (liés au compte Google ; gérés par Google)</td></tr>
  </tbody>
</table>
<p>Ces services peuvent traiter vos données selon leur propre politique de confidentialité : <a href="https://firebase.google.com/support/privacy">Firebase</a>, <a href="https://www.revenuecat.com/privacy">RevenueCat</a>, <a href="https://policies.google.com/privacy">Google Play</a>.</p>

<h3>2.3 Informations que nous ne collectons PAS</h3>
<ul>
  <li>Votre nom, votre adresse e-mail ou votre numéro de téléphone.</li>
  <li>Votre localisation précise ou approximative.</li>
  <li>Vos contacts, photos, données micro ou caméra.</li>
  <li>Les identifiants d&rsquo;appareils sur votre réseau local au-delà de ce qui est nécessaire au fonctionnement de l&rsquo;App (c.-à-d. les adresses des Apple TV explicitement appairés).</li>
</ul>

<h2>3. Comment nous utilisons les informations</h2>
<ul>
  <li>Pour fournir les fonctionnalités principales de l&rsquo;App (contrôler votre Apple TV appairé).</li>
  <li>Pour diagnostiquer les plantages et améliorer la stabilité.</li>
  <li>Pour comprendre les usages agrégés et prioriser les fonctionnalités.</li>
  <li>Pour gérer les abonnements et droits intégrés.</li>
</ul>
<p>Nous n&rsquo;utilisons <strong>pas</strong> vos informations à des fins publicitaires, de profilage ou de décision automatisée produisant des effets juridiques ou significatifs équivalents.</p>

<h2>4. Accès au réseau local</h2>
<p>L&rsquo;App utilise votre réseau Wi-Fi local pour découvrir les appareils Apple TV via mDNS et communiquer avec eux à l&rsquo;aide du protocole Companion d&rsquo;Apple. Cette communication est strictement pair-à-pair et ne transite jamais par nos serveurs (nous n&rsquo;exploitons aucun serveur backend pour cette fonctionnalité).</p>

<h2>5. Partage des données</h2>
<p>Nous ne vendons, ne louons et ne partageons pas vos informations personnelles avec des tiers à des fins de marketing propres. Nous ne partageons les données qu&rsquo;avec les prestataires listés en section 2.2, uniquement pour qu&rsquo;ils fournissent des services en notre nom.</p>

<h2>6. Conservation des données</h2>
<ul>
  <li><strong>Identifiants d&rsquo;appairage sur l&rsquo;appareil</strong> : conservés jusqu&rsquo;à ce que vous retiriez l&rsquo;Apple TV appairé dans l&rsquo;App ou désinstalliez l&rsquo;App.</li>
  <li><strong>Données de plantage et d&rsquo;analyse</strong> : conservées selon la rétention par défaut de Firebase (jusqu&rsquo;à 14 mois pour Analytics ; ~90 jours pour Crashlytics).</li>
  <li><strong>Enregistrements d&rsquo;abonnement</strong> : conservés aussi longtemps que l&rsquo;exigent Google Play et la législation comptable applicable.</li>
</ul>

<h2>7. Vos droits</h2>
<p>Selon votre juridiction (p. ex. RGPD dans l&rsquo;UE, CCPA en Californie), vous pouvez avoir le droit de :</p>
<ul>
  <li>Accéder aux données personnelles que nous détenons sur vous.</li>
  <li>Demander la correction ou la suppression de vos données.</li>
  <li>Vous opposer à certains traitements ou les restreindre.</li>
  <li>Retirer votre consentement à tout moment (p. ex. en désinstallant l&rsquo;App).</li>
</ul>
<p>Pour exercer ces droits, contactez-nous à l&rsquo;adresse e-mail ci-dessous. Pour demander la suppression des données d&rsquo;analyse et de plantage associées à votre appareil, envoyez-nous un e-mail avec pour objet &ldquo;Data Deletion Request&rdquo; ; nous le traiterons dans un délai de 30 jours.</p>

<h2>8. Vie privée des enfants</h2>
<p>Aether TV ne s&rsquo;adresse pas aux enfants de moins de 13 ans (ou l&rsquo;âge minimum équivalent dans votre juridiction). Nous ne collectons pas sciemment de données personnelles auprès d&rsquo;enfants. Si vous pensez qu&rsquo;un enfant nous a fourni des données personnelles, contactez-nous et nous les supprimerons.</p>

<h2>9. Sécurité</h2>
<p>Toute la communication entre l&rsquo;App et votre Apple TV est chiffrée de bout en bout avec ChaCha20-Poly1305, à l&rsquo;aide de clés dérivées via Pair-Setup (SRP-6a) et Pair-Verify (Curve25519 ECDH + Ed25519). La communication avec les services tiers (Firebase, RevenueCat, Google Play) est chiffrée en transit via TLS.</p>

<h2>10. Transferts internationaux de données</h2>
<p>Nos sous-traitants tiers (Google, RevenueCat) peuvent traiter les données aux États-Unis ou dans d&rsquo;autres pays. Lorsque la loi l&rsquo;exige, ces fournisseurs s&rsquo;appuient sur des clauses contractuelles types ou des garanties équivalentes pour les transferts transfrontaliers.</p>

<h2>11. Modifications de cette politique</h2>
<p>Nous pouvons mettre à jour cette Politique de confidentialité de temps à autre. Le cas échéant, nous mettrons à jour la date de &ldquo;Dernière mise à jour&rdquo; en haut de la page. Les modifications substantielles seront mises en évidence dans l&rsquo;App ou sur la fiche Google Play.</p>

<h2>12. Contact</h2>
<p>Pour toute question sur cette Politique de confidentialité ou sur le traitement de vos données, contactez-nous à : <a href="mailto:arkin1614@gmail.com">arkin1614@gmail.com</a></p>

<footer class="legal">&copy; 2026 Aether TV. Aether TV n&rsquo;est pas affiliée à Apple Inc. &ldquo;Apple TV&rdquo; et &ldquo;tvOS&rdquo; sont des marques d&rsquo;Apple Inc., déposées aux États-Unis et dans d&rsquo;autres pays.</footer>
`
};

AETHER_TRANSLATIONS.de = {
  title: "Datenschutzerklärung – Aether TV",
  html: `
<h1>Datenschutzerklärung</h1>
<p class="updated">Aether TV · Zuletzt aktualisiert: 13. Juni 2026</p>

<p>Diese Datenschutzerklärung beschreibt, wie Aether TV (&ldquo;die App&rdquo;, &ldquo;wir&rdquo;) Informationen verarbeitet, wenn Sie unsere mobile Anwendung nutzen. Aether TV ist eine unabhängige Drittanbieter-Fernbedienungs-App für Apple TV-Geräte und steht in keiner Verbindung zu Apple Inc., wird von Apple Inc. nicht unterstützt oder gesponsert.</p>

<h2>1. Zusammenfassung</h2>
<ul>
  <li>Sie müssen <strong>kein</strong> Konto anlegen.</li>
  <li>Wir verkaufen Ihre personenbezogenen Daten <strong>nicht</strong>.</li>
  <li>Die Pairing-Anmeldedaten Ihres Apple TV werden <strong>nur auf Ihrem Gerät</strong> gespeichert (iOS Keychain / Android Keystore) und nie an uns übertragen.</li>
  <li>Die gesamte Kommunikation mit Ihrem Apple TV erfolgt <strong>direkt über Ihr lokales Netzwerk</strong>; es ist kein Remote-Server beteiligt.</li>
  <li>Wir nutzen Firebase (Crashlytics &amp; Analytics) und RevenueCat zur Stabilisierung der App und zur Verwaltung von Abonnements.</li>
</ul>

<h2>2. Informationen, die wir erfassen</h2>

<h3>2.1 Nur auf Ihrem Gerät gespeicherte Informationen</h3>
<p>Die App speichert die Apple TV-Pairing-Anmeldedaten (langlebige Ed25519-Schlüssel, die während Pair-Setup ausgehandelt werden) im sicheren Speicher des Betriebssystems (iOS Keychain oder Android Keystore). Diese Anmeldedaten verlassen Ihr Gerät nicht und sind für uns nicht zugänglich.</p>

<h3>2.2 Automatisch durch Drittanbieter-SDKs erfasste Informationen</h3>
<p>Zum Betrieb, zur Verbesserung und zur Monetarisierung der App integrieren wir die folgenden Drittanbieter-SDKs:</p>
<table>
  <thead>
    <tr><th>Anbieter</th><th>Zweck</th><th>Datenkategorien</th></tr>
  </thead>
  <tbody>
    <tr><td>Google Firebase Crashlytics</td><td>Absturzdiagnose</td><td>Absturz-Stacktraces, Gerätemodell, OS-Version, App-Version, Installations-ID</td></tr>
    <tr><td>Google Firebase Analytics</td><td>Nutzungsanalyse (aggregiert)</td><td>Anonyme App-Ereignisse, Gerätemodell, OS-Version, Land, Sprache, IP-Adresse (gekürzt)</td></tr>
    <tr><td>RevenueCat</td><td>Abonnementverwaltung</td><td>Anonyme Nutzer-ID, Kaufbelege, Entitlement-Status</td></tr>
    <tr><td>Google Play Billing</td><td>In-App-Käufe</td><td>Kauf-Token (mit Google-Konto verknüpft; von Google verarbeitet)</td></tr>
  </tbody>
</table>
<p>Diese Dienste können Ihre Daten gemäß ihren eigenen Datenschutzerklärungen verarbeiten: <a href="https://firebase.google.com/support/privacy">Firebase</a>, <a href="https://www.revenuecat.com/privacy">RevenueCat</a>, <a href="https://policies.google.com/privacy">Google Play</a>.</p>

<h3>2.3 Informationen, die wir NICHT erfassen</h3>
<ul>
  <li>Ihren Namen, Ihre E-Mail-Adresse oder Telefonnummer.</li>
  <li>Ihren genauen oder ungefähren Standort.</li>
  <li>Ihre Kontakte, Fotos, Mikrofon- oder Kameradaten.</li>
  <li>Netzwerkkennungen anderer Geräte in Ihrem lokalen Netzwerk, die über das für den Betrieb der App Notwendige hinausgehen (d. h. die Adressen der von Ihnen ausdrücklich gepairten Apple TVs).</li>
</ul>

<h2>3. Wie wir Informationen verwenden</h2>
<ul>
  <li>Zur Bereitstellung der Kernfunktionalität der App (Steuerung Ihres gepairten Apple TV).</li>
  <li>Zur Diagnose von Abstürzen und zur Verbesserung der Stabilität.</li>
  <li>Zum Verständnis aggregierter Nutzungsmuster und zur Priorisierung von Funktionen.</li>
  <li>Zur Verwaltung von In-App-Abonnements und Entitlements.</li>
</ul>
<p>Wir verwenden Ihre Informationen <strong>nicht</strong> für Werbung, Profiling oder automatisierte Entscheidungen, die rechtliche oder ähnlich erhebliche Auswirkungen haben.</p>

<h2>4. Zugriff auf das lokale Netzwerk</h2>
<p>Die App nutzt Ihr lokales WLAN, um Apple TV-Geräte per mDNS zu erkennen und über Apples Companion-Protokoll mit ihnen zu kommunizieren. Diese Kommunikation erfolgt streng Peer-to-Peer und läuft niemals über unsere Server (wir betreiben für diese Funktionalität keine Backend-Server).</p>

<h2>5. Datenweitergabe</h2>
<p>Wir verkaufen, vermieten oder teilen Ihre personenbezogenen Daten nicht mit Dritten für deren eigene Marketingzwecke. Wir geben Daten nur an die in Abschnitt 2.2 aufgeführten Dienstleister weiter, und zwar ausschließlich, damit sie in unserem Auftrag Dienste erbringen.</p>

<h2>6. Datenspeicherdauer</h2>
<ul>
  <li><strong>Geräteinterne Pairing-Anmeldedaten</strong>: bleiben gespeichert, bis Sie den gepairten Apple TV in der App entfernen oder die App deinstallieren.</li>
  <li><strong>Absturz- und Analysedaten</strong>: gemäß der Standardspeicherdauer von Firebase (bis zu 14 Monate für Analytics; ca. 90 Tage für Crashlytics).</li>
  <li><strong>Abonnementdaten</strong>: solange dies von Google Play und geltendem Buchhaltungsrecht verlangt wird.</li>
</ul>

<h2>7. Ihre Rechte</h2>
<p>Je nach Ihrer Rechtsordnung (z. B. DSGVO in der EU, CCPA in Kalifornien) haben Sie möglicherweise das Recht:</p>
<ul>
  <li>auf Zugang zu den personenbezogenen Daten, die wir über Sie speichern,</li>
  <li>auf Berichtigung oder Löschung Ihrer Daten,</li>
  <li>Widerspruch gegen bestimmte Verarbeitungen einzulegen oder diese einzuschränken,</li>
  <li>Ihre Einwilligung jederzeit zu widerrufen (z. B. durch Deinstallation der App).</li>
</ul>
<p>Um diese Rechte auszuüben, kontaktieren Sie uns unter der unten angegebenen E-Mail-Adresse. Um die Löschung der mit Ihrem Gerät verknüpften Analyse- und Absturzdaten zu beantragen, senden Sie eine E-Mail mit dem Betreff &ldquo;Data Deletion Request&rdquo;; wir bearbeiten Ihre Anfrage innerhalb von 30 Tagen.</p>

<h2>8. Datenschutz von Kindern</h2>
<p>Aether TV richtet sich nicht an Kinder unter 13 Jahren (oder dem entsprechenden Mindestalter in Ihrer Rechtsordnung). Wir erfassen wissentlich keine personenbezogenen Daten von Kindern. Wenn Sie glauben, dass uns ein Kind personenbezogene Daten übermittelt hat, kontaktieren Sie uns; wir werden sie löschen.</p>

<h2>9. Sicherheit</h2>
<p>Die gesamte Kommunikation zwischen der App und Ihrem Apple TV ist Ende-zu-Ende mit ChaCha20-Poly1305 verschlüsselt, wobei die Schlüssel über Pair-Setup (SRP-6a) und Pair-Verify (Curve25519 ECDH + Ed25519) abgeleitet werden. Die Kommunikation mit Drittdiensten (Firebase, RevenueCat, Google Play) ist während der Übertragung per TLS verschlüsselt.</p>

<h2>10. Internationale Datenübermittlungen</h2>
<p>Unsere Drittanbieter-Verarbeiter (Google, RevenueCat) können Daten in den USA oder in anderen Ländern verarbeiten. Soweit gesetzlich erforderlich, stützen sich diese Anbieter auf Standardvertragsklauseln oder gleichwertige Schutzmaßnahmen für die grenzüberschreitende Übermittlung.</p>

<h2>11. Änderungen dieser Erklärung</h2>
<p>Wir können diese Datenschutzerklärung von Zeit zu Zeit aktualisieren. In diesem Fall passen wir das Datum &ldquo;Zuletzt aktualisiert&rdquo; oben auf dieser Seite an. Wesentliche Änderungen werden in der App oder im Google Play-Eintrag hervorgehoben.</p>

<h2>12. Kontakt</h2>
<p>Wenn Sie Fragen zu dieser Datenschutzerklärung oder zur Verarbeitung Ihrer Daten haben, kontaktieren Sie uns unter: <a href="mailto:arkin1614@gmail.com">arkin1614@gmail.com</a></p>

<footer class="legal">&copy; 2026 Aether TV. Aether TV steht in keiner Verbindung zu Apple Inc. &ldquo;Apple TV&rdquo; und &ldquo;tvOS&rdquo; sind Marken von Apple Inc., eingetragen in den USA und anderen Ländern.</footer>
`
};

AETHER_TRANSLATIONS.it = {
  title: "Informativa sulla privacy – Aether TV",
  html: `
<h1>Informativa sulla privacy</h1>
<p class="updated">Aether TV · Ultimo aggiornamento: 13 giugno 2026</p>

<p>La presente Informativa sulla privacy descrive come Aether TV (&ldquo;l&rsquo;App&rdquo;, &ldquo;noi&rdquo;) gestisce le informazioni quando utilizzi la nostra applicazione mobile. Aether TV è un&rsquo;app di telecomando di terze parti indipendente per i dispositivi Apple TV e non è affiliata, approvata o sponsorizzata da Apple Inc.</p>

<h2>1. Riepilogo</h2>
<ul>
  <li><strong>Non</strong> ti chiediamo di creare un account.</li>
  <li><strong>Non</strong> vendiamo le tue informazioni personali.</li>
  <li>Le credenziali di pairing del tuo Apple TV sono memorizzate <strong>solo sul tuo dispositivo</strong> (iOS Keychain / Android Keystore) e non ci vengono mai trasmesse.</li>
  <li>Tutte le comunicazioni con il tuo Apple TV avvengono <strong>direttamente sulla tua rete locale</strong>; non è coinvolto alcun server remoto.</li>
  <li>Utilizziamo Firebase (Crashlytics e Analytics) e RevenueCat per mantenere stabile l&rsquo;app e gestire gli abbonamenti.</li>
</ul>

<h2>2. Informazioni che raccogliamo</h2>

<h3>2.1 Informazioni memorizzate solo sul tuo dispositivo</h3>
<p>L&rsquo;App memorizza le credenziali di pairing dell&rsquo;Apple TV (chiavi Ed25519 a lungo termine negoziate durante Pair-Setup) nello storage sicuro del sistema operativo (iOS Keychain o Android Keystore). Queste credenziali non lasciano mai il tuo dispositivo e non ci sono accessibili.</p>

<h3>2.2 Informazioni raccolte automaticamente da SDK di terze parti</h3>
<p>Per gestire, migliorare e monetizzare l&rsquo;App integriamo i seguenti SDK di terze parti:</p>
<table>
  <thead>
    <tr><th>Fornitore</th><th>Finalità</th><th>Categorie di dati</th></tr>
  </thead>
  <tbody>
    <tr><td>Google Firebase Crashlytics</td><td>Diagnostica dei crash</td><td>Stack trace dei crash, modello del dispositivo, versione OS, versione dell&rsquo;app, ID installazione</td></tr>
    <tr><td>Google Firebase Analytics</td><td>Analisi d&rsquo;uso (aggregate)</td><td>Eventi anonimi dell&rsquo;app, modello del dispositivo, versione OS, paese, lingua, indirizzo IP (troncato)</td></tr>
    <tr><td>RevenueCat</td><td>Gestione abbonamenti</td><td>ID utente anonimo, ricevute d&rsquo;acquisto, stato dell&rsquo;entitlement</td></tr>
    <tr><td>Google Play Billing</td><td>Acquisti in-app</td><td>Token di acquisto (collegati all&rsquo;account Google; gestiti da Google)</td></tr>
  </tbody>
</table>
<p>Questi servizi possono trattare i tuoi dati secondo le rispettive informative sulla privacy: <a href="https://firebase.google.com/support/privacy">Firebase</a>, <a href="https://www.revenuecat.com/privacy">RevenueCat</a>, <a href="https://policies.google.com/privacy">Google Play</a>.</p>

<h3>2.3 Informazioni che NON raccogliamo</h3>
<ul>
  <li>Il tuo nome, indirizzo e-mail o numero di telefono.</li>
  <li>La tua posizione precisa o approssimativa.</li>
  <li>I tuoi contatti, foto, dati di microfono o fotocamera.</li>
  <li>Identificatori di rete dei dispositivi sulla tua rete locale oltre a quanto necessario al funzionamento dell&rsquo;App (cioè gli indirizzi degli Apple TV che hai esplicitamente accoppiato).</li>
</ul>

<h2>3. Come usiamo le informazioni</h2>
<ul>
  <li>Per fornire la funzionalità principale dell&rsquo;App (controllare il tuo Apple TV accoppiato).</li>
  <li>Per diagnosticare i crash e migliorare la stabilità.</li>
  <li>Per comprendere modelli d&rsquo;uso aggregati e dare priorità alle funzionalità.</li>
  <li>Per gestire abbonamenti e diritti in-app.</li>
</ul>
<p><strong>Non</strong> utilizziamo le tue informazioni per pubblicità, profilazione o decisioni automatizzate che producano effetti giuridici o effetti analogamente significativi.</p>

<h2>4. Accesso alla rete locale</h2>
<p>L&rsquo;App usa la tua rete Wi-Fi locale per scoprire i dispositivi Apple TV tramite mDNS e comunicare con essi tramite il protocollo Companion di Apple. Questa comunicazione è strettamente peer-to-peer e non transita mai per i nostri server (non gestiamo server di backend per questa funzionalità).</p>

<h2>5. Condivisione dei dati</h2>
<p>Non vendiamo, noleggiamo né condividiamo le tue informazioni personali con terze parti per le loro finalità di marketing. Condividiamo i dati solo con i fornitori elencati al punto 2.2, esclusivamente affinché eseguano servizi per nostro conto.</p>

<h2>6. Conservazione dei dati</h2>
<ul>
  <li><strong>Credenziali di pairing sul dispositivo</strong>: conservate finché non rimuovi l&rsquo;Apple TV accoppiato nell&rsquo;App o disinstalli l&rsquo;App.</li>
  <li><strong>Dati di crash e analitica</strong>: conservati secondo la conservazione predefinita di Firebase (fino a 14 mesi per Analytics; ~90 giorni per Crashlytics).</li>
  <li><strong>Registrazioni di abbonamento</strong>: conservate per il periodo richiesto da Google Play e dalla normativa contabile applicabile.</li>
</ul>

<h2>7. I tuoi diritti</h2>
<p>A seconda della tua giurisdizione (ad es. GDPR nell&rsquo;UE, CCPA in California) potresti avere il diritto di:</p>
<ul>
  <li>Accedere ai dati personali che deteniamo su di te.</li>
  <li>Richiedere la rettifica o la cancellazione dei tuoi dati.</li>
  <li>Opporti a determinati trattamenti o limitarli.</li>
  <li>Revocare il consenso in qualsiasi momento (ad es. disinstallando l&rsquo;App).</li>
</ul>
<p>Per esercitare tali diritti, contattaci all&rsquo;indirizzo e-mail indicato di seguito. Per richiedere la cancellazione dei dati di analitica e crash associati al tuo dispositivo, invia un&rsquo;e-mail con oggetto &ldquo;Data Deletion Request&rdquo;; la elaboreremo entro 30 giorni.</p>

<h2>8. Privacy dei minori</h2>
<p>Aether TV non è rivolta a minori di 13 anni (o all&rsquo;età minima equivalente nella tua giurisdizione). Non raccogliamo consapevolmente informazioni personali da minori. Se ritieni che un minore ci abbia fornito dati personali, contattaci e li elimineremo.</p>

<h2>9. Sicurezza</h2>
<p>Tutta la comunicazione tra l&rsquo;App e il tuo Apple TV è cifrata end-to-end con ChaCha20-Poly1305, usando chiavi derivate tramite Pair-Setup (SRP-6a) e Pair-Verify (Curve25519 ECDH + Ed25519). La comunicazione con servizi di terze parti (Firebase, RevenueCat, Google Play) è cifrata in transito tramite TLS.</p>

<h2>10. Trasferimenti internazionali di dati</h2>
<p>I nostri responsabili del trattamento di terze parti (Google, RevenueCat) possono trattare i dati negli Stati Uniti o in altri paesi. Ove richiesto dalla legge, tali fornitori si basano su Clausole Contrattuali Standard o garanzie equivalenti per i trasferimenti transfrontalieri.</p>

<h2>11. Modifiche a questa informativa</h2>
<p>Potremmo aggiornare questa Informativa sulla privacy di tanto in tanto. Quando lo faremo, aggiorneremo la data di &ldquo;Ultimo aggiornamento&rdquo; in alto in questa pagina. Le modifiche sostanziali saranno evidenziate all&rsquo;interno dell&rsquo;App o sulla scheda Google Play.</p>

<h2>12. Contatti</h2>
<p>Per qualsiasi domanda su questa Informativa sulla privacy o sulla gestione dei tuoi dati, contattaci a: <a href="mailto:arkin1614@gmail.com">arkin1614@gmail.com</a></p>

<footer class="legal">&copy; 2026 Aether TV. Aether TV non è affiliata ad Apple Inc. &ldquo;Apple TV&rdquo; e &ldquo;tvOS&rdquo; sono marchi di Apple Inc., registrati negli Stati Uniti e in altri paesi.</footer>
`
};

AETHER_TRANSLATIONS.pt = {
  title: "Política de Privacidade – Aether TV",
  html: `
<h1>Política de Privacidade</h1>
<p class="updated">Aether TV · Última atualização: 13 de junho de 2026</p>

<p>Esta Política de Privacidade descreve como o Aether TV (&ldquo;o App&rdquo;, &ldquo;nós&rdquo;) trata as informações quando você usa nosso aplicativo móvel. O Aether TV é um aplicativo independente de controle remoto de terceiros para dispositivos Apple TV e não é afiliado, endossado ou patrocinado pela Apple Inc.</p>

<h2>1. Resumo</h2>
<ul>
  <li><strong>Não</strong> exigimos que você crie uma conta.</li>
  <li><strong>Não</strong> vendemos suas informações pessoais.</li>
  <li>As credenciais de emparelhamento do seu Apple TV são armazenadas <strong>apenas no seu dispositivo</strong> (iOS Keychain / Android Keystore) e nunca são transmitidas para nós.</li>
  <li>Toda a comunicação com seu Apple TV ocorre <strong>diretamente pela sua rede local</strong>; nenhum servidor remoto está envolvido.</li>
  <li>Usamos Firebase (Crashlytics &amp; Analytics) e RevenueCat para manter a estabilidade do app e gerenciar assinaturas.</li>
</ul>

<h2>2. Informações que coletamos</h2>

<h3>2.1 Informações armazenadas apenas no seu dispositivo</h3>
<p>O App armazena as credenciais de emparelhamento do Apple TV (chaves Ed25519 de longa duração negociadas durante o Pair-Setup) no armazenamento seguro do sistema operacional (iOS Keychain ou Android Keystore). Essas credenciais nunca saem do seu dispositivo e não são acessíveis para nós.</p>

<h3>2.2 Informações coletadas automaticamente por SDKs de terceiros</h3>
<p>Para operar, melhorar e monetizar o App, integramos os seguintes SDKs de terceiros:</p>
<table>
  <thead>
    <tr><th>Provedor</th><th>Finalidade</th><th>Categorias de dados</th></tr>
  </thead>
  <tbody>
    <tr><td>Google Firebase Crashlytics</td><td>Diagnóstico de falhas</td><td>Stack traces de falhas, modelo do dispositivo, versão do SO, versão do app, ID de instalação</td></tr>
    <tr><td>Google Firebase Analytics</td><td>Análise de uso (agregada)</td><td>Eventos anônimos do app, modelo do dispositivo, versão do SO, país, idioma, endereço IP (truncado)</td></tr>
    <tr><td>RevenueCat</td><td>Gerenciamento de assinaturas</td><td>ID de usuário anônimo, recibos de compra, status de entitlement</td></tr>
    <tr><td>Google Play Billing</td><td>Compras dentro do app</td><td>Tokens de compra (vinculados à conta Google; tratados pela Google)</td></tr>
  </tbody>
</table>
<p>Esses serviços podem processar seus dados de acordo com suas próprias políticas de privacidade: <a href="https://firebase.google.com/support/privacy">Firebase</a>, <a href="https://www.revenuecat.com/privacy">RevenueCat</a>, <a href="https://policies.google.com/privacy">Google Play</a>.</p>

<h3>2.3 Informações que NÃO coletamos</h3>
<ul>
  <li>Seu nome, endereço de e-mail ou número de telefone.</li>
  <li>Sua localização precisa ou aproximada.</li>
  <li>Seus contatos, fotos, dados de microfone ou câmera.</li>
  <li>Identificadores de dispositivos na sua rede local além do necessário para o funcionamento do App (ou seja, endereços do Apple TV que você emparelhou explicitamente).</li>
</ul>

<h2>3. Como usamos as informações</h2>
<ul>
  <li>Para entregar a funcionalidade principal do App (controlar seu Apple TV emparelhado).</li>
  <li>Para diagnosticar falhas e melhorar a estabilidade.</li>
  <li>Para entender padrões de uso agregados e priorizar funcionalidades.</li>
  <li>Para gerenciar assinaturas e entitlements no App.</li>
</ul>
<p><strong>Não</strong> usamos suas informações para publicidade, criação de perfis ou qualquer decisão automatizada que produza efeitos jurídicos ou similarmente significativos.</p>

<h2>4. Acesso à rede local</h2>
<p>O App usa sua rede Wi-Fi local para descobrir dispositivos Apple TV via mDNS e se comunicar com eles usando o protocolo Companion da Apple. Essa comunicação é estritamente peer-to-peer e nunca passa pelos nossos servidores (não operamos nenhum servidor de backend para essa funcionalidade).</p>

<h2>5. Compartilhamento de dados</h2>
<p>Não vendemos, alugamos ou compartilhamos suas informações pessoais com terceiros para fins de marketing próprios. Compartilhamos dados apenas com os prestadores de serviços listados na seção 2.2, exclusivamente para que executem serviços em nosso nome.</p>

<h2>6. Retenção de dados</h2>
<ul>
  <li><strong>Credenciais de emparelhamento no dispositivo</strong>: mantidas até você remover o Apple TV emparelhado no App ou desinstalar o App.</li>
  <li><strong>Dados de falhas e análise</strong>: retidos conforme a retenção padrão do Firebase (até 14 meses para Analytics; ~90 dias para Crashlytics).</li>
  <li><strong>Registros de assinatura</strong>: retidos pelo tempo exigido pelo Google Play e pela legislação contábil aplicável.</li>
</ul>

<h2>7. Seus direitos</h2>
<p>Dependendo da sua jurisdição (por exemplo, GDPR na UE, CCPA na Califórnia), você pode ter o direito de:</p>
<ul>
  <li>Acessar os dados pessoais que mantemos sobre você.</li>
  <li>Solicitar a correção ou exclusão dos seus dados.</li>
  <li>Opor-se ou restringir determinados tratamentos.</li>
  <li>Retirar o consentimento a qualquer momento (por exemplo, desinstalando o App).</li>
</ul>
<p>Para exercer esses direitos, contate-nos pelo e-mail abaixo. Para solicitar a exclusão dos dados de análise e falhas associados ao seu dispositivo, envie um e-mail com o assunto &ldquo;Data Deletion Request&rdquo;; processaremos em até 30 dias.</p>

<h2>8. Privacidade de crianças</h2>
<p>O Aether TV não é direcionado a crianças menores de 13 anos (ou a idade mínima equivalente na sua jurisdição). Não coletamos intencionalmente informações pessoais de crianças. Se você acredita que uma criança nos forneceu informações pessoais, entre em contato e nós as excluiremos.</p>

<h2>9. Segurança</h2>
<p>Toda a comunicação entre o App e o seu Apple TV é criptografada de ponta a ponta com ChaCha20-Poly1305, usando chaves derivadas via Pair-Setup (SRP-6a) e Pair-Verify (Curve25519 ECDH + Ed25519). A comunicação com serviços de terceiros (Firebase, RevenueCat, Google Play) é criptografada em trânsito via TLS.</p>

<h2>10. Transferências internacionais de dados</h2>
<p>Nossos operadores terceirizados (Google, RevenueCat) podem processar dados nos Estados Unidos ou em outros países. Quando exigido por lei, esses fornecedores se baseiam em Cláusulas Contratuais Padrão ou salvaguardas equivalentes para transferências transfronteiriças.</p>

<h2>11. Alterações nesta política</h2>
<p>Podemos atualizar esta Política de Privacidade periodicamente. Quando o fizermos, revisaremos a data de &ldquo;Última atualização&rdquo; no topo desta página. Alterações materiais serão destacadas dentro do App ou na ficha da Google Play.</p>

<h2>12. Contato</h2>
<p>Se você tiver dúvidas sobre esta Política de Privacidade ou sobre como tratamos seus dados, contate-nos em: <a href="mailto:arkin1614@gmail.com">arkin1614@gmail.com</a></p>

<footer class="legal">&copy; 2026 Aether TV. O Aether TV não é afiliado à Apple Inc. &ldquo;Apple TV&rdquo; e &ldquo;tvOS&rdquo; são marcas da Apple Inc., registradas nos EUA e em outros países.</footer>
`
};

AETHER_TRANSLATIONS.nl = {
  title: "Privacybeleid – Aether TV",
  html: `
<h1>Privacybeleid</h1>
<p class="updated">Aether TV · Laatst bijgewerkt: 13 juni 2026</p>

<p>Dit Privacybeleid beschrijft hoe Aether TV (&ldquo;de App&rdquo;, &ldquo;wij&rdquo;) omgaat met informatie wanneer u onze mobiele applicatie gebruikt. Aether TV is een onafhankelijke afstandsbedieningsapp van een derde partij voor Apple TV-apparaten en is niet gelieerd aan, onderschreven door of gesponsord door Apple Inc.</p>

<h2>1. Samenvatting</h2>
<ul>
  <li>U hoeft <strong>geen</strong> account aan te maken.</li>
  <li>Wij verkopen uw persoonsgegevens <strong>niet</strong>.</li>
  <li>De pairing-gegevens van uw Apple TV worden <strong>alleen op uw apparaat</strong> opgeslagen (iOS Keychain / Android Keystore) en worden nooit naar ons verzonden.</li>
  <li>Alle communicatie met uw Apple TV verloopt <strong>direct via uw lokale netwerk</strong>; er is geen externe server bij betrokken.</li>
  <li>Wij gebruiken Firebase (Crashlytics &amp; Analytics) en RevenueCat om de app stabiel te houden en abonnementen te beheren.</li>
</ul>

<h2>2. Informatie die wij verzamelen</h2>

<h3>2.1 Informatie die alleen op uw apparaat wordt opgeslagen</h3>
<p>De App slaat de pairing-gegevens van de Apple TV op (langlopende Ed25519-sleutels die tijdens Pair-Setup worden uitonderhandeld) in de beveiligde opslag van het besturingssysteem (iOS Keychain of Android Keystore). Deze gegevens verlaten uw apparaat nooit en zijn voor ons niet toegankelijk.</p>

<h3>2.2 Door SDK&rsquo;s van derden automatisch verzamelde informatie</h3>
<p>Om de App te exploiteren, te verbeteren en te monetariseren, integreren wij de volgende SDK&rsquo;s van derden:</p>
<table>
  <thead>
    <tr><th>Leverancier</th><th>Doel</th><th>Datacategorieën</th></tr>
  </thead>
  <tbody>
    <tr><td>Google Firebase Crashlytics</td><td>Crash-diagnose</td><td>Crash stack traces, apparaatmodel, OS-versie, app-versie, installatie-ID</td></tr>
    <tr><td>Google Firebase Analytics</td><td>Gebruiksanalyse (geaggregeerd)</td><td>Anonieme app-gebeurtenissen, apparaatmodel, OS-versie, land, taal, IP-adres (afgekort)</td></tr>
    <tr><td>RevenueCat</td><td>Abonnementenbeheer</td><td>Anonieme gebruikers-ID, aankoopbonnen, entitlement-status</td></tr>
    <tr><td>Google Play Billing</td><td>In-app aankopen</td><td>Aankooptokens (gekoppeld aan Google-account; verwerkt door Google)</td></tr>
  </tbody>
</table>
<p>Deze diensten kunnen uw gegevens verwerken volgens hun eigen privacybeleid: <a href="https://firebase.google.com/support/privacy">Firebase</a>, <a href="https://www.revenuecat.com/privacy">RevenueCat</a>, <a href="https://policies.google.com/privacy">Google Play</a>.</p>

<h3>2.3 Informatie die wij NIET verzamelen</h3>
<ul>
  <li>Uw naam, e-mailadres of telefoonnummer.</li>
  <li>Uw exacte of geschatte locatie.</li>
  <li>Uw contacten, foto&rsquo;s, microfoon- of cameragegevens.</li>
  <li>Netwerk-identificatoren van apparaten in uw lokale netwerk buiten wat nodig is voor de werking van de App (d.w.z. de adressen van Apple TV-apparaten die u expliciet hebt gepaird).</li>
</ul>

<h2>3. Hoe wij informatie gebruiken</h2>
<ul>
  <li>Om de kernfunctionaliteit van de App te leveren (uw gepairde Apple TV bedienen).</li>
  <li>Om crashes te diagnosticeren en de stabiliteit te verbeteren.</li>
  <li>Om geaggregeerde gebruikspatronen te begrijpen en functies te prioriteren.</li>
  <li>Om in-app abonnementen en entitlements te beheren.</li>
</ul>
<p>Wij gebruiken uw informatie <strong>niet</strong> voor reclame, profilering of geautomatiseerde besluitvorming die rechtsgevolgen of vergelijkbaar aanzienlijke gevolgen voor u heeft.</p>

<h2>4. Toegang tot lokaal netwerk</h2>
<p>De App gebruikt uw lokale wifi-netwerk om Apple TV-apparaten te ontdekken via mDNS en met hen te communiceren via Apple&rsquo;s Companion-protocol. Deze communicatie verloopt strikt peer-to-peer en gaat nooit via onze servers (wij beheren geen backend-servers voor deze functie).</p>

<h2>5. Gegevensuitwisseling</h2>
<p>Wij verkopen, verhuren of delen uw persoonsgegevens niet met derden voor hun eigen marketingdoeleinden. Wij delen gegevens uitsluitend met de in sectie 2.2 vermelde dienstverleners, en alleen om namens ons diensten te verrichten.</p>

<h2>6. Bewaartermijnen</h2>
<ul>
  <li><strong>Pairing-gegevens op het apparaat</strong>: bewaard totdat u de gepairde Apple TV in de App verwijdert of de App deïnstalleert.</li>
  <li><strong>Crash- en analysegegevens</strong>: bewaard conform de standaardbewaartermijn van Firebase (tot 14 maanden voor Analytics; ~90 dagen voor Crashlytics).</li>
  <li><strong>Abonnementsgegevens</strong>: bewaard zolang vereist door Google Play en toepasselijke boekhoudwetgeving.</li>
</ul>

<h2>7. Uw rechten</h2>
<p>Afhankelijk van uw rechtsgebied (bv. AVG in de EU, CCPA in Californië) hebt u mogelijk het recht om:</p>
<ul>
  <li>Toegang te krijgen tot de persoonsgegevens die wij over u bewaren.</li>
  <li>Correctie of verwijdering van uw gegevens te verzoeken.</li>
  <li>Bezwaar te maken tegen of bepaalde verwerking te beperken.</li>
  <li>Uw toestemming op elk moment in te trekken (bv. door de App te deïnstalleren).</li>
</ul>
<p>Om deze rechten uit te oefenen, neemt u contact met ons op via het onderstaande e-mailadres. Om verwijdering te verzoeken van analyse- en crashgegevens die aan uw apparaat zijn gekoppeld, stuurt u een e-mail met als onderwerp &ldquo;Data Deletion Request&rdquo;; wij behandelen het binnen 30 dagen.</p>

<h2>8. Privacy van kinderen</h2>
<p>Aether TV is niet bedoeld voor kinderen jonger dan 13 jaar (of de equivalente minimumleeftijd in uw rechtsgebied). Wij verzamelen niet bewust persoonsgegevens van kinderen. Als u denkt dat een kind ons persoonsgegevens heeft verstrekt, neem dan contact op en wij verwijderen deze.</p>

<h2>9. Beveiliging</h2>
<p>Alle communicatie tussen de App en uw Apple TV is end-to-end versleuteld met ChaCha20-Poly1305, met sleutels die zijn afgeleid via Pair-Setup (SRP-6a) en Pair-Verify (Curve25519 ECDH + Ed25519). Communicatie met diensten van derden (Firebase, RevenueCat, Google Play) is tijdens transport versleuteld via TLS.</p>

<h2>10. Internationale gegevensoverdrachten</h2>
<p>Onze verwerkers (Google, RevenueCat) kunnen gegevens verwerken in de Verenigde Staten of andere landen. Waar wettelijk vereist, baseren deze leveranciers zich op standaardcontractbepalingen of gelijkwaardige waarborgen voor grensoverschrijdende overdrachten.</p>

<h2>11. Wijzigingen in dit beleid</h2>
<p>Wij kunnen dit Privacybeleid van tijd tot tijd bijwerken. Wanneer wij dat doen, passen wij de datum &ldquo;Laatst bijgewerkt&rdquo; bovenaan deze pagina aan. Materiële wijzigingen worden in de App of in de Google Play-vermelding benadrukt.</p>

<h2>12. Contact</h2>
<p>Hebt u vragen over dit Privacybeleid of over hoe wij met uw gegevens omgaan, neem dan contact op via: <a href="mailto:arkin1614@gmail.com">arkin1614@gmail.com</a></p>

<footer class="legal">&copy; 2026 Aether TV. Aether TV is niet gelieerd aan Apple Inc. &ldquo;Apple TV&rdquo; en &ldquo;tvOS&rdquo; zijn handelsmerken van Apple Inc., geregistreerd in de VS en andere landen.</footer>
`
};

AETHER_TRANSLATIONS.ru = {
  title: "Политика конфиденциальности – Aether TV",
  html: `
<h1>Политика конфиденциальности</h1>
<p class="updated">Aether TV · Последнее обновление: 13 июня 2026 г.</p>

<p>Настоящая Политика конфиденциальности описывает, как Aether TV (&ldquo;Приложение&rdquo;, &ldquo;мы&rdquo;) обрабатывает информацию при использовании нашего мобильного приложения. Aether TV — независимое стороннее приложение-пульт для устройств Apple TV, не связанное с Apple Inc., не одобренное и не спонсируемое Apple Inc.</p>

<h2>1. Краткий обзор</h2>
<ul>
  <li>Мы <strong>не</strong> требуем создавать учётную запись.</li>
  <li>Мы <strong>не</strong> продаём ваши персональные данные.</li>
  <li>Учётные данные сопряжения с Apple TV хранятся <strong>только на вашем устройстве</strong> (iOS Keychain / Android Keystore) и никогда не передаются нам.</li>
  <li>Всё взаимодействие с Apple TV происходит <strong>напрямую через вашу локальную сеть</strong>; ни один удалённый сервер в этом не участвует.</li>
  <li>Мы используем Firebase (Crashlytics и Analytics) и RevenueCat для поддержания стабильности приложения и управления подписками.</li>
</ul>

<h2>2. Какие сведения мы собираем</h2>

<h3>2.1 Информация, хранящаяся только на вашем устройстве</h3>
<p>Приложение хранит учётные данные сопряжения с Apple TV (долгоживущие ключи Ed25519, согласованные во время Pair-Setup) в защищённом хранилище ОС (iOS Keychain или Android Keystore). Эти данные никогда не покидают ваше устройство и нам недоступны.</p>

<h3>2.2 Информация, автоматически собираемая SDK сторонних поставщиков</h3>
<p>Для работы, улучшения и монетизации Приложения мы интегрируем следующие сторонние SDK:</p>
<table>
  <thead>
    <tr><th>Поставщик</th><th>Назначение</th><th>Категории данных</th></tr>
  </thead>
  <tbody>
    <tr><td>Google Firebase Crashlytics</td><td>Диагностика сбоев</td><td>Стек вызовов сбоев, модель устройства, версия ОС, версия приложения, ID установки</td></tr>
    <tr><td>Google Firebase Analytics</td><td>Аналитика использования (агрегированная)</td><td>Анонимные события приложения, модель устройства, версия ОС, страна, язык, IP-адрес (усечённый)</td></tr>
    <tr><td>RevenueCat</td><td>Управление подписками</td><td>Анонимный ID пользователя, чеки покупок, статус прав (entitlement)</td></tr>
    <tr><td>Google Play Billing</td><td>Покупки внутри приложения</td><td>Токены покупок (связаны с аккаунтом Google; обрабатываются Google)</td></tr>
  </tbody>
</table>
<p>Эти службы могут обрабатывать ваши данные в соответствии с собственными политиками конфиденциальности: <a href="https://firebase.google.com/support/privacy">Firebase</a>, <a href="https://www.revenuecat.com/privacy">RevenueCat</a>, <a href="https://policies.google.com/privacy">Google Play</a>.</p>

<h3>2.3 Какие сведения мы НЕ собираем</h3>
<ul>
  <li>Ваше имя, адрес электронной почты или номер телефона.</li>
  <li>Ваше точное или приблизительное местоположение.</li>
  <li>Ваши контакты, фотографии, данные микрофона или камеры.</li>
  <li>Сетевые идентификаторы устройств в вашей локальной сети, кроме необходимых для работы Приложения (то есть адресов Apple TV, с которыми вы явно сопряжены).</li>
</ul>

<h2>3. Как мы используем информацию</h2>
<ul>
  <li>Для предоставления основной функциональности Приложения (управление сопряжённым Apple TV).</li>
  <li>Для диагностики сбоев и повышения стабильности.</li>
  <li>Для понимания агрегированных шаблонов использования и приоритезации функций.</li>
  <li>Для управления подписками и правами внутри Приложения.</li>
</ul>
<p>Мы <strong>не</strong> используем вашу информацию для рекламы, профилирования или автоматизированного принятия решений, которые имеют правовые или иные существенные последствия для вас.</p>

<h2>4. Доступ к локальной сети</h2>
<p>Приложение использует вашу локальную сеть Wi-Fi для обнаружения устройств Apple TV через mDNS и обмена данными с ними по протоколу Companion от Apple. Это взаимодействие строго peer-to-peer и не проходит через наши серверы (мы не используем серверную часть для этой функции).</p>

<h2>5. Передача данных</h2>
<p>Мы не продаём, не сдаём в аренду и не передаём ваши персональные данные третьим лицам для их собственных маркетинговых целей. Мы передаём данные только поставщикам услуг, перечисленным в разделе 2.2, и только для оказания ими услуг от нашего имени.</p>

<h2>6. Сроки хранения данных</h2>
<ul>
  <li><strong>Учётные данные сопряжения на устройстве</strong>: хранятся до тех пор, пока вы не удалите сопряжённый Apple TV в Приложении или не удалите само Приложение.</li>
  <li><strong>Данные о сбоях и аналитика</strong>: хранятся согласно стандартным срокам Firebase (до 14 месяцев для Analytics; ~90 дней для Crashlytics).</li>
  <li><strong>Записи о подписках</strong>: хранятся в течение срока, требуемого Google Play и применимым законодательством о бухгалтерском учёте.</li>
</ul>

<h2>7. Ваши права</h2>
<p>В зависимости от вашей юрисдикции (например, GDPR в ЕС, CCPA в Калифорнии) у вас могут быть права:</p>
<ul>
  <li>Доступ к персональным данным, которые мы храним о вас.</li>
  <li>Требовать исправления или удаления ваших данных.</li>
  <li>Возражать против определённой обработки или ограничивать её.</li>
  <li>Отозвать согласие в любое время (например, удалив Приложение).</li>
</ul>
<p>Чтобы воспользоваться этими правами, свяжитесь с нами по адресу электронной почты, указанному ниже. Чтобы запросить удаление аналитических данных и данных о сбоях, связанных с вашим устройством, отправьте письмо с темой &ldquo;Data Deletion Request&rdquo;; мы обработаем его в течение 30 дней.</p>

<h2>8. Конфиденциальность детей</h2>
<p>Aether TV не предназначено для детей младше 13 лет (или эквивалентного минимального возраста в вашей юрисдикции). Мы сознательно не собираем персональные данные детей. Если вы считаете, что ребёнок предоставил нам персональные данные, свяжитесь с нами, и мы их удалим.</p>

<h2>9. Безопасность</h2>
<p>Всё взаимодействие между Приложением и вашим Apple TV защищено сквозным шифрованием ChaCha20-Poly1305 с ключами, полученными через Pair-Setup (SRP-6a) и Pair-Verify (Curve25519 ECDH + Ed25519). Связь со сторонними службами (Firebase, RevenueCat, Google Play) шифруется при передаче с использованием TLS.</p>

<h2>10. Международная передача данных</h2>
<p>Наши сторонние процессоры (Google, RevenueCat) могут обрабатывать данные в США или других странах. Где это требуется по закону, эти поставщики опираются на стандартные договорные положения или эквивалентные меры защиты для трансграничной передачи.</p>

<h2>11. Изменения этой политики</h2>
<p>Мы можем время от времени обновлять данную Политику конфиденциальности. В этом случае мы обновим дату &ldquo;Последнее обновление&rdquo; вверху этой страницы. Существенные изменения будут выделены в Приложении или на странице Google Play.</p>

<h2>12. Контакты</h2>
<p>Если у вас есть вопросы об этой Политике конфиденциальности или о том, как мы обрабатываем ваши данные, свяжитесь с нами: <a href="mailto:arkin1614@gmail.com">arkin1614@gmail.com</a></p>

<footer class="legal">&copy; 2026 Aether TV. Aether TV не связана с Apple Inc. &ldquo;Apple TV&rdquo; и &ldquo;tvOS&rdquo; — товарные знаки Apple Inc., зарегистрированные в США и других странах.</footer>
`
};

AETHER_TRANSLATIONS.pl = {
  title: "Polityka prywatności – Aether TV",
  html: `
<h1>Polityka prywatności</h1>
<p class="updated">Aether TV · Ostatnia aktualizacja: 13 czerwca 2026 r.</p>

<p>Niniejsza Polityka prywatności opisuje, w jaki sposób Aether TV (&ldquo;Aplikacja&rdquo;, &ldquo;my&rdquo;) przetwarza informacje, gdy korzystasz z naszej aplikacji mobilnej. Aether TV to niezależna aplikacja-pilot innej firmy do urządzeń Apple TV i nie jest powiązana, wspierana ani sponsorowana przez Apple Inc.</p>

<h2>1. Podsumowanie</h2>
<ul>
  <li><strong>Nie</strong> wymagamy zakładania konta.</li>
  <li><strong>Nie</strong> sprzedajemy Twoich danych osobowych.</li>
  <li>Dane parowania Apple TV są przechowywane <strong>tylko na Twoim urządzeniu</strong> (iOS Keychain / Android Keystore) i nigdy nie są nam przesyłane.</li>
  <li>Cała komunikacja z Apple TV odbywa się <strong>bezpośrednio w Twojej sieci lokalnej</strong>; żaden zdalny serwer nie jest w to zaangażowany.</li>
  <li>Używamy Firebase (Crashlytics i Analytics) oraz RevenueCat, aby utrzymać stabilność aplikacji i zarządzać subskrypcjami.</li>
</ul>

<h2>2. Informacje, które zbieramy</h2>

<h3>2.1 Informacje przechowywane wyłącznie na Twoim urządzeniu</h3>
<p>Aplikacja przechowuje dane parowania Apple TV (długoterminowe klucze Ed25519 wynegocjowane podczas Pair-Setup) w bezpiecznym magazynie systemu operacyjnego (iOS Keychain lub Android Keystore). Te dane nigdy nie opuszczają Twojego urządzenia i nie są dla nas dostępne.</p>

<h3>2.2 Informacje zbierane automatycznie przez SDK podmiotów trzecich</h3>
<p>Aby obsługiwać, ulepszać i zarabiać na Aplikacji, integrujemy następujące SDK podmiotów trzecich:</p>
<table>
  <thead>
    <tr><th>Dostawca</th><th>Cel</th><th>Kategorie danych</th></tr>
  </thead>
  <tbody>
    <tr><td>Google Firebase Crashlytics</td><td>Diagnostyka awarii</td><td>Ślady stosu, model urządzenia, wersja systemu, wersja aplikacji, ID instalacji</td></tr>
    <tr><td>Google Firebase Analytics</td><td>Analityka użytkowania (zagregowana)</td><td>Anonimowe zdarzenia aplikacji, model urządzenia, wersja systemu, kraj, język, adres IP (skrócony)</td></tr>
    <tr><td>RevenueCat</td><td>Zarządzanie subskrypcjami</td><td>Anonimowy identyfikator użytkownika, paragony zakupu, status uprawnień</td></tr>
    <tr><td>Google Play Billing</td><td>Zakupy w aplikacji</td><td>Tokeny zakupów (powiązane z kontem Google; przetwarzane przez Google)</td></tr>
  </tbody>
</table>
<p>Te usługi mogą przetwarzać Twoje dane zgodnie z własnymi politykami prywatności: <a href="https://firebase.google.com/support/privacy">Firebase</a>, <a href="https://www.revenuecat.com/privacy">RevenueCat</a>, <a href="https://policies.google.com/privacy">Google Play</a>.</p>

<h3>2.3 Informacje, których NIE zbieramy</h3>
<ul>
  <li>Twojego imienia, adresu e-mail ani numeru telefonu.</li>
  <li>Twojej dokładnej lub przybliżonej lokalizacji.</li>
  <li>Twoich kontaktów, zdjęć, danych mikrofonu ani kamery.</li>
  <li>Identyfikatorów urządzeń w sieci lokalnej wykraczających poza to, co jest konieczne do działania Aplikacji (tj. adresów Apple TV, z którymi się sparowałeś).</li>
</ul>

<h2>3. Jak wykorzystujemy informacje</h2>
<ul>
  <li>Aby zapewnić podstawową funkcjonalność Aplikacji (sterowanie sparowanym Apple TV).</li>
  <li>Aby diagnozować awarie i poprawiać stabilność.</li>
  <li>Aby rozumieć zagregowane wzorce użytkowania i priorytetyzować funkcje.</li>
  <li>Aby zarządzać subskrypcjami i uprawnieniami w aplikacji.</li>
</ul>
<p>Nie wykorzystujemy Twoich informacji do reklam, profilowania ani zautomatyzowanego podejmowania decyzji wywołujących wobec Ciebie skutki prawne lub w podobny sposób istotne.</p>

<h2>4. Dostęp do sieci lokalnej</h2>
<p>Aplikacja używa Twojej lokalnej sieci Wi-Fi do wykrywania urządzeń Apple TV przez mDNS i komunikacji z nimi za pomocą protokołu Companion firmy Apple. Komunikacja ta odbywa się ściśle peer-to-peer i nigdy nie przechodzi przez nasze serwery (nie prowadzimy żadnego serwera backendowego dla tej funkcji).</p>

<h2>5. Udostępnianie danych</h2>
<p>Nie sprzedajemy, nie wynajmujemy ani nie udostępniamy Twoich danych osobowych podmiotom trzecim w ich własnych celach marketingowych. Dane udostępniamy wyłącznie dostawcom wymienionym w sekcji 2.2 i wyłącznie w celu świadczenia przez nich usług w naszym imieniu.</p>

<h2>6. Przechowywanie danych</h2>
<ul>
  <li><strong>Dane parowania na urządzeniu</strong>: przechowywane do momentu, gdy usuniesz sparowany Apple TV w Aplikacji lub odinstalujesz Aplikację.</li>
  <li><strong>Dane awarii i analityki</strong>: przechowywane zgodnie z domyślną retencją Firebase (do 14 miesięcy dla Analytics; ~90 dni dla Crashlytics).</li>
  <li><strong>Rekordy subskrypcji</strong>: przechowywane tak długo, jak wymagają tego Google Play i obowiązujące przepisy rachunkowe.</li>
</ul>

<h2>7. Twoje prawa</h2>
<p>W zależności od jurysdykcji (np. RODO w UE, CCPA w Kalifornii) możesz mieć prawo do:</p>
<ul>
  <li>Dostępu do danych osobowych, które przechowujemy.</li>
  <li>Żądania sprostowania lub usunięcia danych.</li>
  <li>Sprzeciwu wobec określonego przetwarzania lub jego ograniczenia.</li>
  <li>Wycofania zgody w dowolnym momencie (np. przez odinstalowanie Aplikacji).</li>
</ul>
<p>Aby skorzystać z tych praw, skontaktuj się z nami na adres e-mail podany poniżej. Aby zażądać usunięcia danych analitycznych i danych awarii powiązanych z Twoim urządzeniem, wyślij wiadomość z tematem &ldquo;Data Deletion Request&rdquo;; rozpatrzymy ją w ciągu 30 dni.</p>

<h2>8. Prywatność dzieci</h2>
<p>Aether TV nie jest skierowana do dzieci poniżej 13 roku życia (lub równoważnego minimalnego wieku w Twojej jurysdykcji). Świadomie nie gromadzimy danych osobowych od dzieci. Jeśli sądzisz, że dziecko przekazało nam dane osobowe, skontaktuj się z nami, a usuniemy je.</p>

<h2>9. Bezpieczeństwo</h2>
<p>Cała komunikacja między Aplikacją a Twoim Apple TV jest szyfrowana end-to-end za pomocą ChaCha20-Poly1305, z kluczami pochodzącymi z Pair-Setup (SRP-6a) i Pair-Verify (Curve25519 ECDH + Ed25519). Komunikacja z usługami podmiotów trzecich (Firebase, RevenueCat, Google Play) jest szyfrowana w transporcie za pomocą TLS.</p>

<h2>10. Międzynarodowe przekazywanie danych</h2>
<p>Nasi podwykonawcy (Google, RevenueCat) mogą przetwarzać dane w Stanach Zjednoczonych lub innych krajach. Tam, gdzie wymagają tego przepisy, dostawcy ci opierają się na Standardowych Klauzulach Umownych lub równoważnych zabezpieczeniach dla przekazywania danych poza granice.</p>

<h2>11. Zmiany niniejszej polityki</h2>
<p>Możemy okresowo aktualizować niniejszą Politykę prywatności. W takim wypadku zmienimy datę &ldquo;Ostatnia aktualizacja&rdquo; na górze strony. Istotne zmiany zostaną podkreślone w Aplikacji lub w opisie na Google Play.</p>

<h2>12. Kontakt</h2>
<p>Jeśli masz pytania dotyczące tej Polityki prywatności lub sposobu przetwarzania danych, skontaktuj się z nami: <a href="mailto:arkin1614@gmail.com">arkin1614@gmail.com</a></p>

<footer class="legal">&copy; 2026 Aether TV. Aether TV nie jest powiązana z Apple Inc. &ldquo;Apple TV&rdquo; i &ldquo;tvOS&rdquo; są znakami towarowymi Apple Inc. zarejestrowanymi w USA i innych krajach.</footer>
`
};

AETHER_TRANSLATIONS.tr = {
  title: "Gizlilik Politikası – Aether TV",
  html: `
<h1>Gizlilik Politikası</h1>
<p class="updated">Aether TV · Son güncelleme: 13 Haziran 2026</p>

<p>Bu Gizlilik Politikası, mobil uygulamamızı kullanırken Aether TV&rsquo;nin (&ldquo;Uygulama&rdquo;, &ldquo;biz&rdquo;) bilgileri nasıl işlediğini açıklar. Aether TV, Apple TV cihazları için bağımsız bir üçüncü taraf uzaktan kumanda uygulamasıdır ve Apple Inc. ile bağlantılı, onaylı veya desteklenen bir uygulama değildir.</p>

<h2>1. Özet</h2>
<ul>
  <li>Hesap oluşturmanızı <strong>gerektirmiyoruz</strong>.</li>
  <li>Kişisel bilgilerinizi <strong>satmıyoruz</strong>.</li>
  <li>Apple TV eşleştirme kimlik bilgileriniz <strong>yalnızca cihazınızda</strong> saklanır (iOS Keychain / Android Keystore) ve hiçbir zaman bize iletilmez.</li>
  <li>Apple TV ile tüm iletişim <strong>doğrudan yerel ağınız üzerinden</strong> gerçekleşir; uzaktaki herhangi bir sunucu sürece dahil olmaz.</li>
  <li>Uygulama kararlılığını korumak ve abonelikleri yönetmek için Firebase (Crashlytics ve Analytics) ile RevenueCat kullanıyoruz.</li>
</ul>

<h2>2. Topladığımız bilgiler</h2>

<h3>2.1 Yalnızca cihazınızda saklanan bilgiler</h3>
<p>Uygulama, Apple TV eşleştirme kimlik bilgilerini (Pair-Setup sırasında müzakere edilen uzun ömürlü Ed25519 anahtarları) işletim sisteminin güvenli depolama alanında (iOS Keychain veya Android Keystore) saklar. Bu kimlik bilgileri cihazınızdan asla çıkmaz ve bize erişilebilir değildir.</p>

<h3>2.2 Üçüncü taraf SDK&rsquo;lar tarafından otomatik olarak toplanan bilgiler</h3>
<p>Uygulamayı çalıştırmak, geliştirmek ve gelir elde etmek için aşağıdaki üçüncü taraf SDK&rsquo;ları entegre ediyoruz:</p>
<table>
  <thead>
    <tr><th>Sağlayıcı</th><th>Amaç</th><th>Veri kategorileri</th></tr>
  </thead>
  <tbody>
    <tr><td>Google Firebase Crashlytics</td><td>Çökme tanılaması</td><td>Çökme yığını izleri, cihaz modeli, OS sürümü, uygulama sürümü, kurulum kimliği</td></tr>
    <tr><td>Google Firebase Analytics</td><td>Kullanım analizi (toplu)</td><td>Anonim uygulama olayları, cihaz modeli, OS sürümü, ülke, dil, IP adresi (kısaltılmış)</td></tr>
    <tr><td>RevenueCat</td><td>Abonelik yönetimi</td><td>Anonim kullanıcı kimliği, satın alma makbuzları, hak (entitlement) durumu</td></tr>
    <tr><td>Google Play Billing</td><td>Uygulama içi satın alma</td><td>Satın alma tokenları (Google hesabına bağlı; Google tarafından işlenir)</td></tr>
  </tbody>
</table>
<p>Bu hizmetler verilerinizi kendi gizlilik politikalarına göre işleyebilir: <a href="https://firebase.google.com/support/privacy">Firebase</a>, <a href="https://www.revenuecat.com/privacy">RevenueCat</a>, <a href="https://policies.google.com/privacy">Google Play</a>.</p>

<h3>2.3 Toplamadığımız bilgiler</h3>
<ul>
  <li>Adınız, e-posta adresiniz veya telefon numaranız.</li>
  <li>Hassas veya yaklaşık konumunuz.</li>
  <li>Kişileriniz, fotoğraflarınız, mikrofon veya kamera verileriniz.</li>
  <li>Uygulamanın çalışması için gerekli olanın ötesinde yerel ağdaki cihaz tanımlayıcıları (yani açıkça eşleştirdiğiniz Apple TV adresleri).</li>
</ul>

<h2>3. Bilgileri nasıl kullanırız</h2>
<ul>
  <li>Uygulamanın temel işlevselliğini sağlamak için (eşleştirilmiş Apple TV&rsquo;nizi kontrol etmek).</li>
  <li>Çökmeleri tanılamak ve kararlılığı artırmak.</li>
  <li>Toplu kullanım kalıplarını anlamak ve özellikleri önceliklendirmek.</li>
  <li>Uygulama içi abonelikleri ve hakları yönetmek.</li>
</ul>
<p>Bilgilerinizi reklam, profilleme veya sizin için hukuki ya da benzer şekilde önemli sonuçlar doğuran otomatik karar alma amacıyla <strong>kullanmıyoruz</strong>.</p>

<h2>4. Yerel ağ erişimi</h2>
<p>Uygulama, Apple TV cihazlarını mDNS aracılığıyla keşfetmek ve onlarla Apple&rsquo;ın Companion protokolünü kullanarak iletişim kurmak için yerel Wi-Fi ağınızı kullanır. Bu iletişim katı bir şekilde eşler arası yapılır ve sunucularımızdan asla geçmez (bu işlevsellik için arka uç sunucu çalıştırmıyoruz).</p>

<h2>5. Veri paylaşımı</h2>
<p>Kişisel bilgilerinizi üçüncü tarafların kendi pazarlama amaçları için satmaz, kiralamaz veya paylaşmayız. Verileri yalnızca 2.2 bölümünde listelenen hizmet sağlayıcılarla, yalnızca bizim adımıza hizmet sunmaları için paylaşırız.</p>

<h2>6. Veri saklama</h2>
<ul>
  <li><strong>Cihaz üzerindeki eşleştirme kimlik bilgileri</strong>: Uygulamada eşleştirilmiş Apple TV&rsquo;yi kaldırana veya Uygulamayı kaldırana kadar saklanır.</li>
  <li><strong>Çökme ve analiz verileri</strong>: Firebase varsayılan saklama süresine göre saklanır (Analytics için 14 aya kadar; Crashlytics için ~90 gün).</li>
  <li><strong>Abonelik kayıtları</strong>: Google Play ve geçerli muhasebe mevzuatının gerektirdiği süre boyunca saklanır.</li>
</ul>

<h2>7. Haklarınız</h2>
<p>Bulunduğunuz yargı bölgesine bağlı olarak (örn. AB&rsquo;de GDPR, Kaliforniya&rsquo;da CCPA) aşağıdaki haklara sahip olabilirsiniz:</p>
<ul>
  <li>Hakkınızda tuttuğumuz kişisel verilere erişme.</li>
  <li>Verilerinizin düzeltilmesini veya silinmesini talep etme.</li>
  <li>Belirli işlemelere itiraz etme veya bunları kısıtlama.</li>
  <li>İstediğiniz zaman onayı geri çekme (örn. Uygulamayı kaldırarak).</li>
</ul>
<p>Bu hakları kullanmak için aşağıdaki e-posta adresinden bizimle iletişime geçin. Cihazınıza ait analiz ve çökme verilerinin silinmesini talep etmek için &ldquo;Data Deletion Request&rdquo; konulu bir e-posta gönderin; 30 gün içinde işleme alacağız.</p>

<h2>8. Çocukların gizliliği</h2>
<p>Aether TV, 13 yaşın altındaki çocuklara (veya yargı bölgenizdeki eşdeğer asgari yaşa) yönelik değildir. Çocuklardan bilerek kişisel bilgi toplamayız. Bir çocuğun bize kişisel bilgi sağladığını düşünüyorsanız, lütfen bizimle iletişime geçin; sileceğiz.</p>

<h2>9. Güvenlik</h2>
<p>Uygulama ile Apple TV&rsquo;niz arasındaki tüm iletişim, Pair-Setup (SRP-6a) ve Pair-Verify (Curve25519 ECDH + Ed25519) ile türetilmiş anahtarlar kullanılarak ChaCha20-Poly1305 ile uçtan uca şifrelenir. Üçüncü taraf hizmetleriyle (Firebase, RevenueCat, Google Play) iletişim, taşıma sırasında TLS ile şifrelenir.</p>

<h2>10. Uluslararası veri aktarımı</h2>
<p>Üçüncü taraf işleyicilerimiz (Google, RevenueCat) verileri Amerika Birleşik Devletleri&rsquo;nde veya diğer ülkelerde işleyebilir. Yasaların gerektirdiği durumlarda bu sağlayıcılar, sınır ötesi aktarımlar için Standart Sözleşme Maddeleri&rsquo;ne veya eşdeğer güvencelere dayanır.</p>

<h2>11. Bu politikadaki değişiklikler</h2>
<p>Bu Gizlilik Politikası&rsquo;nı zaman zaman güncelleyebiliriz. Güncellediğimizde, bu sayfanın üst kısmındaki &ldquo;Son güncelleme&rdquo; tarihini revize edeceğiz. Esaslı değişiklikler Uygulama içinde veya Google Play sayfasında vurgulanacaktır.</p>

<h2>12. İletişim</h2>
<p>Bu Gizlilik Politikası veya verilerinizi nasıl işlediğimiz hakkında sorularınız varsa bize ulaşın: <a href="mailto:arkin1614@gmail.com">arkin1614@gmail.com</a></p>

<footer class="legal">&copy; 2026 Aether TV. Aether TV, Apple Inc. ile bağlantılı değildir. &ldquo;Apple TV&rdquo; ve &ldquo;tvOS&rdquo;, Apple Inc.&rsquo;in ABD ve diğer ülkelerde tescilli ticari markalarıdır.</footer>
`
};

AETHER_TRANSLATIONS.el = {
  title: "Πολιτική Απορρήτου – Aether TV",
  html: `
<h1>Πολιτική Απορρήτου</h1>
<p class="updated">Aether TV · Τελευταία ενημέρωση: 13 Ιουνίου 2026</p>

<p>Η παρούσα Πολιτική Απορρήτου περιγράφει τον τρόπο με τον οποίο η Aether TV (&ldquo;η Εφαρμογή&rdquo;, &ldquo;εμείς&rdquo;) χειρίζεται πληροφορίες όταν χρησιμοποιείτε την εφαρμογή κινητού μας. Η Aether TV είναι μια ανεξάρτητη εφαρμογή τηλεχειριστηρίου τρίτου μέρους για συσκευές Apple TV και δεν είναι συνεργαζόμενη, εγκεκριμένη ή χορηγούμενη από την Apple Inc.</p>

<h2>1. Σύνοψη</h2>
<ul>
  <li><strong>Δεν</strong> απαιτούμε να δημιουργήσετε λογαριασμό.</li>
  <li><strong>Δεν</strong> πουλάμε τα προσωπικά σας στοιχεία.</li>
  <li>Τα διαπιστευτήρια αντιστοίχισης Apple TV αποθηκεύονται <strong>μόνο στη συσκευή σας</strong> (iOS Keychain / Android Keystore) και δεν μεταδίδονται ποτέ σε εμάς.</li>
  <li>Όλη η επικοινωνία με το Apple TV πραγματοποιείται <strong>απευθείας μέσω του τοπικού σας δικτύου</strong>· κανένας απομακρυσμένος διακομιστής δεν εμπλέκεται.</li>
  <li>Χρησιμοποιούμε το Firebase (Crashlytics &amp; Analytics) και το RevenueCat για τη σταθερότητα της εφαρμογής και τη διαχείριση των συνδρομών.</li>
</ul>

<h2>2. Πληροφορίες που συλλέγουμε</h2>

<h3>2.1 Πληροφορίες που αποθηκεύονται μόνο στη συσκευή σας</h3>
<p>Η Εφαρμογή αποθηκεύει τα διαπιστευτήρια αντιστοίχισης Apple TV (κλειδιά Ed25519 μακράς διάρκειας που διαπραγματεύονται κατά το Pair-Setup) στον ασφαλή χώρο αποθήκευσης του λειτουργικού συστήματος (iOS Keychain ή Android Keystore). Αυτά τα διαπιστευτήρια δεν φεύγουν ποτέ από τη συσκευή σας και δεν είναι προσβάσιμα από εμάς.</p>

<h3>2.2 Πληροφορίες που συλλέγονται αυτόματα από SDK τρίτων</h3>
<p>Για τη λειτουργία, βελτίωση και αξιοποίηση της Εφαρμογής, ενσωματώνουμε τα ακόλουθα SDK τρίτων:</p>
<table>
  <thead>
    <tr><th>Πάροχος</th><th>Σκοπός</th><th>Κατηγορίες δεδομένων</th></tr>
  </thead>
  <tbody>
    <tr><td>Google Firebase Crashlytics</td><td>Διάγνωση σφαλμάτων</td><td>Ίχνη στοίβας σφαλμάτων, μοντέλο συσκευής, έκδοση OS, έκδοση εφαρμογής, ID εγκατάστασης</td></tr>
    <tr><td>Google Firebase Analytics</td><td>Αναλυτικά στοιχεία χρήσης (συγκεντρωτικά)</td><td>Ανώνυμα συμβάντα εφαρμογής, μοντέλο συσκευής, έκδοση OS, χώρα, γλώσσα, διεύθυνση IP (περικομμένη)</td></tr>
    <tr><td>RevenueCat</td><td>Διαχείριση συνδρομών</td><td>Ανώνυμο ID χρήστη, αποδείξεις αγορών, κατάσταση δικαιωμάτων</td></tr>
    <tr><td>Google Play Billing</td><td>Αγορές εντός εφαρμογής</td><td>Tokens αγοράς (συνδεδεμένα με λογαριασμό Google· τα χειρίζεται η Google)</td></tr>
  </tbody>
</table>
<p>Αυτές οι υπηρεσίες ενδέχεται να επεξεργάζονται τα δεδομένα σας σύμφωνα με τις δικές τους πολιτικές απορρήτου: <a href="https://firebase.google.com/support/privacy">Firebase</a>, <a href="https://www.revenuecat.com/privacy">RevenueCat</a>, <a href="https://policies.google.com/privacy">Google Play</a>.</p>

<h3>2.3 Πληροφορίες που ΔΕΝ συλλέγουμε</h3>
<ul>
  <li>Το όνομά σας, τη διεύθυνση email ή τον αριθμό τηλεφώνου.</li>
  <li>Την ακριβή ή κατά προσέγγιση τοποθεσία σας.</li>
  <li>Τις επαφές σας, τις φωτογραφίες, τα δεδομένα μικροφώνου ή κάμερας.</li>
  <li>Αναγνωριστικά συσκευών στο τοπικό σας δίκτυο πέρα από όσα απαιτούνται για τη λειτουργία της Εφαρμογής (δηλαδή τις διευθύνσεις Apple TV με τις οποίες αντιστοιχίσατε ρητά).</li>
</ul>

<h2>3. Πώς χρησιμοποιούμε τις πληροφορίες</h2>
<ul>
  <li>Για την παροχή της βασικής λειτουργικότητας της Εφαρμογής (έλεγχος του αντιστοιχισμένου Apple TV).</li>
  <li>Για τη διάγνωση σφαλμάτων και τη βελτίωση της σταθερότητας.</li>
  <li>Για την κατανόηση συγκεντρωτικών προτύπων χρήσης και την ιεράρχηση λειτουργιών.</li>
  <li>Για τη διαχείριση συνδρομών και δικαιωμάτων εντός της εφαρμογής.</li>
</ul>
<p><strong>Δεν</strong> χρησιμοποιούμε τις πληροφορίες σας για διαφήμιση, profiling ή αυτοματοποιημένη λήψη αποφάσεων που παράγει νομικά ή παρομοίως σημαντικά αποτελέσματα.</p>

<h2>4. Πρόσβαση στο τοπικό δίκτυο</h2>
<p>Η Εφαρμογή χρησιμοποιεί το τοπικό σας δίκτυο Wi-Fi για να ανακαλύψει συσκευές Apple TV μέσω mDNS και να επικοινωνήσει μαζί τους χρησιμοποιώντας το πρωτόκολλο Companion της Apple. Αυτή η επικοινωνία είναι αυστηρά peer-to-peer και δεν διέρχεται ποτέ από τους διακομιστές μας (δεν λειτουργούμε διακομιστή backend για αυτή τη λειτουργία).</p>

<h2>5. Κοινή χρήση δεδομένων</h2>
<p>Δεν πουλάμε, ενοικιάζουμε ή κοινοποιούμε τα προσωπικά σας στοιχεία σε τρίτους για τους δικούς τους σκοπούς μάρκετινγκ. Κοινοποιούμε δεδομένα μόνο στους παρόχους υπηρεσιών που αναφέρονται στην ενότητα 2.2, αποκλειστικά για την εκτέλεση υπηρεσιών για λογαριασμό μας.</p>

<h2>6. Διατήρηση δεδομένων</h2>
<ul>
  <li><strong>Διαπιστευτήρια αντιστοίχισης στη συσκευή</strong>: διατηρούνται μέχρι να αφαιρέσετε το αντιστοιχισμένο Apple TV στην Εφαρμογή ή να καταργήσετε την εγκατάσταση της Εφαρμογής.</li>
  <li><strong>Δεδομένα σφαλμάτων και ανάλυσης</strong>: διατηρούνται σύμφωνα με την προεπιλεγμένη διατήρηση του Firebase (έως 14 μήνες για το Analytics· ~90 ημέρες για το Crashlytics).</li>
  <li><strong>Αρχεία συνδρομών</strong>: διατηρούνται για όσο απαιτείται από το Google Play και την ισχύουσα λογιστική νομοθεσία.</li>
</ul>

<h2>7. Τα δικαιώματά σας</h2>
<p>Ανάλογα με τη δικαιοδοσία σας (π.χ. GDPR στην ΕΕ, CCPA στην Καλιφόρνια), μπορεί να έχετε το δικαίωμα:</p>
<ul>
  <li>Πρόσβασης στα προσωπικά δεδομένα που τηρούμε για εσάς.</li>
  <li>Αιτήματος διόρθωσης ή διαγραφής των δεδομένων σας.</li>
  <li>Εναντίωσης ή περιορισμού ορισμένης επεξεργασίας.</li>
  <li>Ανάκλησης της συγκατάθεσης ανά πάσα στιγμή (π.χ. καταργώντας την εγκατάσταση της Εφαρμογής).</li>
</ul>
<p>Για να ασκήσετε αυτά τα δικαιώματα, επικοινωνήστε μαζί μας στη διεύθυνση email παρακάτω. Για να ζητήσετε διαγραφή δεδομένων ανάλυσης και σφαλμάτων που σχετίζονται με τη συσκευή σας, στείλτε email με θέμα &ldquo;Data Deletion Request&rdquo;· θα το επεξεργαστούμε εντός 30 ημερών.</p>

<h2>8. Απόρρητο παιδιών</h2>
<p>Η Aether TV δεν απευθύνεται σε παιδιά κάτω των 13 ετών (ή στην ισοδύναμη ελάχιστη ηλικία στη δικαιοδοσία σας). Δεν συλλέγουμε εν γνώσει μας προσωπικές πληροφορίες από παιδιά. Εάν πιστεύετε ότι ένα παιδί μας έχει παράσχει προσωπικές πληροφορίες, επικοινωνήστε μαζί μας και θα τις διαγράψουμε.</p>

<h2>9. Ασφάλεια</h2>
<p>Όλη η επικοινωνία μεταξύ της Εφαρμογής και του Apple TV σας είναι κρυπτογραφημένη από άκρο σε άκρο με ChaCha20-Poly1305, χρησιμοποιώντας κλειδιά που παράγονται μέσω Pair-Setup (SRP-6a) και Pair-Verify (Curve25519 ECDH + Ed25519). Η επικοινωνία με υπηρεσίες τρίτων (Firebase, RevenueCat, Google Play) είναι κρυπτογραφημένη κατά τη μεταφορά με TLS.</p>

<h2>10. Διεθνείς μεταφορές δεδομένων</h2>
<p>Οι τρίτοι επεξεργαστές μας (Google, RevenueCat) ενδέχεται να επεξεργάζονται δεδομένα στις Ηνωμένες Πολιτείες ή σε άλλες χώρες. Όπου απαιτείται από το νόμο, αυτοί οι πάροχοι βασίζονται σε Τυποποιημένες Συμβατικές Ρήτρες ή ισοδύναμες διασφαλίσεις για διασυνοριακές μεταφορές.</p>

<h2>11. Αλλαγές σε αυτή την πολιτική</h2>
<p>Ενδέχεται να ενημερώσουμε αυτή την Πολιτική Απορρήτου κατά καιρούς. Όταν το κάνουμε, θα αναθεωρήσουμε την ημερομηνία &ldquo;Τελευταία ενημέρωση&rdquo; στην κορυφή αυτής της σελίδας. Σημαντικές αλλαγές θα επισημανθούν εντός της Εφαρμογής ή στην καταχώριση Google Play.</p>

<h2>12. Επικοινωνία</h2>
<p>Εάν έχετε ερωτήσεις σχετικά με αυτή την Πολιτική Απορρήτου ή τον τρόπο που χειριζόμαστε τα δεδομένα σας, επικοινωνήστε μαζί μας στο: <a href="mailto:arkin1614@gmail.com">arkin1614@gmail.com</a></p>

<footer class="legal">&copy; 2026 Aether TV. Η Aether TV δεν είναι συνεργαζόμενη με την Apple Inc. Τα &ldquo;Apple TV&rdquo; και &ldquo;tvOS&rdquo; είναι εμπορικά σήματα της Apple Inc., κατατεθειμένα στις ΗΠΑ και σε άλλες χώρες.</footer>
`
};

AETHER_TRANSLATIONS.cs = {
  title: "Zásady ochrany osobních údajů – Aether TV",
  html: `
<h1>Zásady ochrany osobních údajů</h1>
<p class="updated">Aether TV · Poslední aktualizace: 13. června 2026</p>

<p>Tyto Zásady ochrany osobních údajů popisují, jak Aether TV (&ldquo;Aplikace&rdquo;, &ldquo;my&rdquo;) zachází s informacemi při používání naší mobilní aplikace. Aether TV je nezávislá aplikace dálkového ovládání třetí strany pro zařízení Apple TV a není spojena s Apple Inc., schválena ani sponzorována společností Apple Inc.</p>

<h2>1. Shrnutí</h2>
<ul>
  <li><strong>Nevyžadujeme</strong>, abyste si vytvořili účet.</li>
  <li>Vaše osobní údaje <strong>neprodáváme</strong>.</li>
  <li>Přihlašovací údaje pro spárování s Apple TV jsou uloženy <strong>pouze na vašem zařízení</strong> (iOS Keychain / Android Keystore) a nikdy nejsou nám předávány.</li>
  <li>Veškerá komunikace s Apple TV probíhá <strong>přímo přes vaši místní síť</strong>; žádný vzdálený server se neúčastní.</li>
  <li>Používáme Firebase (Crashlytics a Analytics) a RevenueCat pro stabilitu aplikace a správu předplatných.</li>
</ul>

<h2>2. Informace, které shromažďujeme</h2>

<h3>2.1 Informace uložené pouze ve vašem zařízení</h3>
<p>Aplikace ukládá přihlašovací údaje pro spárování Apple TV (dlouhodobé klíče Ed25519 dojednané během Pair-Setup) do zabezpečeného úložiště operačního systému (iOS Keychain nebo Android Keystore). Tyto údaje nikdy neopouštějí vaše zařízení a my k nim nemáme přístup.</p>

<h3>2.2 Informace shromažďované automaticky SDK třetích stran</h3>
<p>Pro provoz, vylepšení a monetizaci Aplikace integrujeme následující SDK třetích stran:</p>
<table>
  <thead>
    <tr><th>Poskytovatel</th><th>Účel</th><th>Kategorie údajů</th></tr>
  </thead>
  <tbody>
    <tr><td>Google Firebase Crashlytics</td><td>Diagnostika pádů</td><td>Stack trace pádu, model zařízení, verze OS, verze aplikace, ID instalace</td></tr>
    <tr><td>Google Firebase Analytics</td><td>Analytika použití (agregovaná)</td><td>Anonymní události aplikace, model zařízení, verze OS, země, jazyk, IP adresa (zkrácená)</td></tr>
    <tr><td>RevenueCat</td><td>Správa předplatných</td><td>Anonymní ID uživatele, doklady o nákupu, stav oprávnění (entitlement)</td></tr>
    <tr><td>Google Play Billing</td><td>Nákupy v aplikaci</td><td>Tokeny nákupu (propojené s účtem Google; zpracovává Google)</td></tr>
  </tbody>
</table>
<p>Tyto služby mohou zpracovávat vaše údaje podle vlastních zásad ochrany osobních údajů: <a href="https://firebase.google.com/support/privacy">Firebase</a>, <a href="https://www.revenuecat.com/privacy">RevenueCat</a>, <a href="https://policies.google.com/privacy">Google Play</a>.</p>

<h3>2.3 Informace, které NESHROMAŽĎUJEME</h3>
<ul>
  <li>Vaše jméno, e-mailovou adresu nebo telefonní číslo.</li>
  <li>Vaši přesnou nebo přibližnou polohu.</li>
  <li>Vaše kontakty, fotografie, data z mikrofonu nebo kamery.</li>
  <li>Síťové identifikátory zařízení ve vaší místní síti nad rámec toho, co je nutné pro fungování Aplikace (tj. adresy Apple TV, s nimiž jste explicitně provedli párování).</li>
</ul>

<h2>3. Jak používáme informace</h2>
<ul>
  <li>Pro poskytování hlavní funkcionality Aplikace (ovládání spárovaného Apple TV).</li>
  <li>Pro diagnostiku pádů a zlepšování stability.</li>
  <li>Pro pochopení agregovaných vzorců používání a stanovení priorit funkcí.</li>
  <li>Pro správu předplatných a oprávnění v aplikaci.</li>
</ul>
<p>Vaše informace <strong>nepoužíváme</strong> k reklamě, profilování ani automatizovanému rozhodování s právními či obdobně závažnými účinky.</p>

<h2>4. Přístup k místní síti</h2>
<p>Aplikace používá vaši místní Wi-Fi síť k vyhledávání zařízení Apple TV prostřednictvím mDNS a ke komunikaci s nimi pomocí protokolu Companion od Apple. Tato komunikace probíhá výhradně peer-to-peer a nikdy neprochází našimi servery (pro tuto funkčnost neprovozujeme žádné backendové servery).</p>

<h2>5. Sdílení údajů</h2>
<p>Vaše osobní údaje neprodáváme, nepronajímáme ani nesdílíme s třetími stranami pro jejich vlastní marketingové účely. Údaje sdílíme pouze s poskytovateli uvedenými v sekci 2.2, a to výhradně proto, aby naším jménem poskytovali služby.</p>

<h2>6. Doba uchovávání údajů</h2>
<ul>
  <li><strong>Přihlašovací údaje pro párování v zařízení</strong>: uchovávány, dokud v Aplikaci nevymažete spárovaný Apple TV nebo Aplikaci neodinstalujete.</li>
  <li><strong>Data pádů a analytiky</strong>: uchovávány podle výchozího uchovávání Firebase (do 14 měsíců pro Analytics; ~90 dní pro Crashlytics).</li>
  <li><strong>Záznamy o předplatném</strong>: uchovávány po dobu vyžadovanou Google Play a platnými účetními předpisy.</li>
</ul>

<h2>7. Vaše práva</h2>
<p>V závislosti na vaší jurisdikci (např. GDPR v EU, CCPA v Kalifornii) můžete mít právo:</p>
<ul>
  <li>získat přístup k osobním údajům, které o vás uchováváme,</li>
  <li>požadovat opravu nebo výmaz svých údajů,</li>
  <li>vznést námitku proti určitému zpracování nebo jej omezit,</li>
  <li>kdykoli odvolat souhlas (např. odinstalováním Aplikace).</li>
</ul>
<p>Pro uplatnění těchto práv nás kontaktujte na e-mailové adrese níže. Chcete-li požádat o výmaz analytických dat a dat pádů spojených s vaším zařízením, zašlete e-mail s předmětem &ldquo;Data Deletion Request&rdquo;; vyřídíme jej do 30 dnů.</p>

<h2>8. Soukromí dětí</h2>
<p>Aether TV není určena pro děti mladší 13 let (nebo odpovídajícího minimálního věku ve vaší jurisdikci). Vědomě neshromažďujeme osobní údaje od dětí. Pokud se domníváte, že nám dítě poskytlo osobní údaje, kontaktujte nás a my je smažeme.</p>

<h2>9. Bezpečnost</h2>
<p>Veškerá komunikace mezi Aplikací a vaším Apple TV je šifrována end-to-end pomocí ChaCha20-Poly1305 s klíči odvozenými přes Pair-Setup (SRP-6a) a Pair-Verify (Curve25519 ECDH + Ed25519). Komunikace s službami třetích stran (Firebase, RevenueCat, Google Play) je šifrována při přenosu pomocí TLS.</p>

<h2>10. Mezinárodní přenosy údajů</h2>
<p>Naši zpracovatelé třetích stran (Google, RevenueCat) mohou zpracovávat údaje ve Spojených státech nebo v jiných zemích. Tam, kde to zákon vyžaduje, se tito poskytovatelé opírají o Standardní smluvní doložky nebo rovnocenné záruky pro přeshraniční přenosy.</p>

<h2>11. Změny těchto zásad</h2>
<p>Tyto Zásady ochrany osobních údajů můžeme čas od času aktualizovat. V takovém případě upravíme datum &ldquo;Poslední aktualizace&rdquo; v horní části této stránky. Podstatné změny budou zvýrazněny v Aplikaci nebo v záznamu Google Play.</p>

<h2>12. Kontakt</h2>
<p>Máte-li dotazy k těmto Zásadám ochrany osobních údajů nebo k tomu, jak nakládáme s vašimi údaji, kontaktujte nás na: <a href="mailto:arkin1614@gmail.com">arkin1614@gmail.com</a></p>

<footer class="legal">&copy; 2026 Aether TV. Aether TV není spojena s Apple Inc. &ldquo;Apple TV&rdquo; a &ldquo;tvOS&rdquo; jsou ochranné známky společnosti Apple Inc. registrované v USA a dalších zemích.</footer>
`
};

AETHER_TRANSLATIONS.da = {
  title: "Privatlivspolitik – Aether TV",
  html: `
<h1>Privatlivspolitik</h1>
<p class="updated">Aether TV · Senest opdateret: 13. juni 2026</p>

<p>Denne privatlivspolitik beskriver, hvordan Aether TV (&ldquo;Appen&rdquo;, &ldquo;vi&rdquo;) håndterer oplysninger, når du bruger vores mobilapplikation. Aether TV er en uafhængig fjernbetjeningsapp fra tredjepart til Apple TV-enheder og er ikke tilknyttet, godkendt eller sponsoreret af Apple Inc.</p>

<h2>1. Resumé</h2>
<ul>
  <li>Vi <strong>kræver ikke</strong>, at du opretter en konto.</li>
  <li>Vi <strong>sælger ikke</strong> dine personlige oplysninger.</li>
  <li>Apple TV-parringsoplysninger gemmes <strong>kun på din enhed</strong> (iOS Keychain / Android Keystore) og overføres aldrig til os.</li>
  <li>Al kommunikation med din Apple TV foregår <strong>direkte via dit lokale netværk</strong>; ingen ekstern server er involveret.</li>
  <li>Vi bruger Firebase (Crashlytics og Analytics) og RevenueCat for at holde appen stabil og administrere abonnementer.</li>
</ul>

<h2>2. Oplysninger vi indsamler</h2>

<h3>2.1 Oplysninger der kun gemmes på din enhed</h3>
<p>Appen gemmer Apple TV-parringsoplysninger (langlivede Ed25519-nøgler, der forhandles under Pair-Setup) i operativsystemets sikre lager (iOS Keychain eller Android Keystore). Disse oplysninger forlader aldrig din enhed og er ikke tilgængelige for os.</p>

<h3>2.2 Oplysninger indsamlet automatisk af tredjeparts-SDK&rsquo;er</h3>
<p>For at drive, forbedre og tjene penge på appen integrerer vi følgende tredjeparts-SDK&rsquo;er:</p>
<table>
  <thead>
    <tr><th>Udbyder</th><th>Formål</th><th>Datakategorier</th></tr>
  </thead>
  <tbody>
    <tr><td>Google Firebase Crashlytics</td><td>Nedbrudsdiagnostik</td><td>Nedbrudsstak-trace, enhedsmodel, OS-version, app-version, installations-ID</td></tr>
    <tr><td>Google Firebase Analytics</td><td>Brugsanalyse (aggregeret)</td><td>Anonyme app-hændelser, enhedsmodel, OS-version, land, sprog, IP-adresse (afkortet)</td></tr>
    <tr><td>RevenueCat</td><td>Abonnementshåndtering</td><td>Anonymt bruger-ID, købskvitteringer, entitlement-status</td></tr>
    <tr><td>Google Play Billing</td><td>In-app-køb</td><td>Købstokens (knyttet til Google-konto; behandlet af Google)</td></tr>
  </tbody>
</table>
<p>Disse tjenester kan behandle dine data i overensstemmelse med deres egne privatlivspolitikker: <a href="https://firebase.google.com/support/privacy">Firebase</a>, <a href="https://www.revenuecat.com/privacy">RevenueCat</a>, <a href="https://policies.google.com/privacy">Google Play</a>.</p>

<h3>2.3 Oplysninger vi IKKE indsamler</h3>
<ul>
  <li>Dit navn, e-mailadresse eller telefonnummer.</li>
  <li>Din præcise eller omtrentlige placering.</li>
  <li>Dine kontakter, billeder, mikrofon- eller kameradata.</li>
  <li>Netværksidentifikatorer for enheder på dit lokale netværk ud over, hvad der er nødvendigt for appens funktion (dvs. adresser på de Apple TV, du udtrykkeligt parrer med).</li>
</ul>

<h2>3. Hvordan vi bruger oplysninger</h2>
<ul>
  <li>For at levere appens kernefunktionalitet (styre din parrede Apple TV).</li>
  <li>For at diagnosticere nedbrud og forbedre stabiliteten.</li>
  <li>For at forstå aggregerede brugsmønstre og prioritere funktioner.</li>
  <li>For at administrere in-app-abonnementer og entitlements.</li>
</ul>
<p>Vi bruger <strong>ikke</strong> dine oplysninger til reklame, profilering eller automatiseret beslutningstagning, der har retlige eller tilsvarende betydelige virkninger.</p>

<h2>4. Adgang til lokalt netværk</h2>
<p>Appen bruger dit lokale Wi-Fi-netværk til at finde Apple TV-enheder via mDNS og kommunikere med dem ved hjælp af Apples Companion-protokol. Denne kommunikation er strengt peer-to-peer og passerer aldrig vores servere (vi driver ingen backend-servere til denne funktion).</p>

<h2>5. Datadeling</h2>
<p>Vi sælger, udlejer eller deler ikke dine personlige oplysninger med tredjeparter til deres egne markedsføringsformål. Vi deler kun data med de udbydere, der er angivet i afsnit 2.2, og kun for at de kan udføre tjenester på vores vegne.</p>

<h2>6. Opbevaring af data</h2>
<ul>
  <li><strong>Parringsoplysninger på enheden</strong>: opbevares, indtil du fjerner den parrede Apple TV i appen eller afinstallerer appen.</li>
  <li><strong>Nedbruds- og analysedata</strong>: opbevares i henhold til Firebases standardopbevaring (op til 14 måneder for Analytics; ~90 dage for Crashlytics).</li>
  <li><strong>Abonnementsoptegnelser</strong>: opbevares så længe det kræves af Google Play og gældende regnskabslovgivning.</li>
</ul>

<h2>7. Dine rettigheder</h2>
<p>Afhængigt af din jurisdiktion (f.eks. GDPR i EU, CCPA i Californien) kan du have ret til:</p>
<ul>
  <li>Adgang til de personoplysninger, vi har om dig.</li>
  <li>Anmode om berigtigelse eller sletning af dine oplysninger.</li>
  <li>Gøre indsigelse mod eller begrænse visse behandlinger.</li>
  <li>Tilbagekalde samtykke når som helst (f.eks. ved at afinstallere appen).</li>
</ul>
<p>For at udøve disse rettigheder skal du kontakte os på e-mailadressen nedenfor. For at anmode om sletning af analyse- og nedbrudsdata knyttet til din enhed skal du sende en e-mail med emnet &ldquo;Data Deletion Request&rdquo;; vi behandler den inden for 30 dage.</p>

<h2>8. Børns privatliv</h2>
<p>Aether TV er ikke rettet mod børn under 13 år (eller den tilsvarende mindstealder i din jurisdiktion). Vi indsamler ikke bevidst personoplysninger fra børn. Hvis du mener, at et barn har givet os personoplysninger, så kontakt os, og vi sletter dem.</p>

<h2>9. Sikkerhed</h2>
<p>Al kommunikation mellem appen og din Apple TV er end-to-end-krypteret med ChaCha20-Poly1305 med nøgler afledt via Pair-Setup (SRP-6a) og Pair-Verify (Curve25519 ECDH + Ed25519). Kommunikation med tredjepartstjenester (Firebase, RevenueCat, Google Play) krypteres under transport med TLS.</p>

<h2>10. Internationale dataoverførsler</h2>
<p>Vores tredjeparts databehandlere (Google, RevenueCat) kan behandle data i USA eller andre lande. Hvor loven kræver det, baserer disse udbydere sig på Standardkontraktbestemmelser eller tilsvarende garantier for grænseoverskridende overførsler.</p>

<h2>11. Ændringer af denne politik</h2>
<p>Vi kan opdatere denne privatlivspolitik fra tid til anden. Når vi gør det, opdaterer vi datoen &ldquo;Senest opdateret&rdquo; øverst på siden. Væsentlige ændringer fremhæves i appen eller på Google Play-siden.</p>

<h2>12. Kontakt</h2>
<p>Hvis du har spørgsmål om denne privatlivspolitik eller om, hvordan vi håndterer dine data, så kontakt os på: <a href="mailto:arkin1614@gmail.com">arkin1614@gmail.com</a></p>

<footer class="legal">&copy; 2026 Aether TV. Aether TV er ikke tilknyttet Apple Inc. &ldquo;Apple TV&rdquo; og &ldquo;tvOS&rdquo; er varemærker tilhørende Apple Inc., registreret i USA og andre lande.</footer>
`
};

AETHER_TRANSLATIONS.fi = {
  title: "Tietosuojakäytäntö – Aether TV",
  html: `
<h1>Tietosuojakäytäntö</h1>
<p class="updated">Aether TV · Viimeksi päivitetty: 13. kesäkuuta 2026</p>

<p>Tämä tietosuojakäytäntö kuvaa, miten Aether TV (&ldquo;Sovellus&rdquo;, &ldquo;me&rdquo;) käsittelee tietoja, kun käytät mobiilisovellustamme. Aether TV on riippumaton kolmannen osapuolen kaukosäädinsovellus Apple TV -laitteille, eikä se ole Apple Inc.:n yhteistyökumppani, hyväksymä tai sponsoroima.</p>

<h2>1. Yhteenveto</h2>
<ul>
  <li><strong>Emme</strong> vaadi tilin luomista.</li>
  <li>Henkilötietojasi <strong>ei myydä</strong>.</li>
  <li>Apple TV:n laiteparitustiedot tallennetaan <strong>vain laitteellesi</strong> (iOS Keychain / Android Keystore) eikä niitä koskaan välitetä meille.</li>
  <li>Kaikki viestintä Apple TV:n kanssa tapahtuu <strong>suoraan paikallisverkkosi kautta</strong>; etäpalvelinta ei käytetä.</li>
  <li>Käytämme Firebasea (Crashlytics ja Analytics) sekä RevenueCatia sovelluksen vakauden ylläpitoon ja tilausten hallintaan.</li>
</ul>

<h2>2. Mitä tietoja keräämme</h2>

<h3>2.1 Vain laitteellesi tallennetut tiedot</h3>
<p>Sovellus tallentaa Apple TV:n laiteparitustiedot (pitkäkestoiset Ed25519-avaimet, joista neuvotellaan Pair-Setupin aikana) käyttöjärjestelmän suojattuun tallennustilaan (iOS Keychain tai Android Keystore). Nämä tiedot eivät koskaan poistu laitteeltasi eivätkä ole meidän käytettävissämme.</p>

<h3>2.2 Kolmannen osapuolen SDK:iden automaattisesti keräämät tiedot</h3>
<p>Sovelluksen ylläpitoa, parantamista ja kaupallistamista varten integroimme seuraavat kolmannen osapuolen SDK:t:</p>
<table>
  <thead>
    <tr><th>Tarjoaja</th><th>Tarkoitus</th><th>Tietoluokat</th></tr>
  </thead>
  <tbody>
    <tr><td>Google Firebase Crashlytics</td><td>Kaatumisten diagnostiikka</td><td>Kaatumisten pinokuvat, laitemalli, käyttöjärjestelmän versio, sovellusversio, asennustunnus</td></tr>
    <tr><td>Google Firebase Analytics</td><td>Käyttöanalytiikka (yhdistelmä)</td><td>Anonyymit sovellustapahtumat, laitemalli, käyttöjärjestelmän versio, maa, kieli, IP-osoite (lyhennetty)</td></tr>
    <tr><td>RevenueCat</td><td>Tilausten hallinta</td><td>Anonyymi käyttäjätunnus, ostokuitit, käyttöoikeuden (entitlement) tila</td></tr>
    <tr><td>Google Play Billing</td><td>Sovelluksen sisäiset ostot</td><td>Ostotokenit (sidottu Google-tiliin; Googlen käsittelemä)</td></tr>
  </tbody>
</table>
<p>Nämä palvelut voivat käsitellä tietojasi omien tietosuojakäytäntöjensä mukaisesti: <a href="https://firebase.google.com/support/privacy">Firebase</a>, <a href="https://www.revenuecat.com/privacy">RevenueCat</a>, <a href="https://policies.google.com/privacy">Google Play</a>.</p>

<h3>2.3 Tiedot, joita EMME kerää</h3>
<ul>
  <li>Nimesi, sähköpostiosoitteesi tai puhelinnumerosi.</li>
  <li>Tarkka tai likimääräinen sijaintisi.</li>
  <li>Yhteystietosi, kuvasi, mikrofonin tai kameran tiedot.</li>
  <li>Paikallisverkkosi laitteiden tunnisteita sovelluksen toiminnan kannalta tarpeellisen ulkopuolelta (eli niiden Apple TV -laitteiden osoitteet, joiden kanssa olet nimenomaisesti tehnyt parituksen).</li>
</ul>

<h2>3. Miten käytämme tietoja</h2>
<ul>
  <li>Sovelluksen ydintoiminnallisuuden tarjoamiseen (paritetun Apple TV:n hallintaan).</li>
  <li>Kaatumisten diagnosointiin ja vakauden parantamiseen.</li>
  <li>Yhdistettyjen käyttömallien ymmärtämiseen ja ominaisuuksien priorisointiin.</li>
  <li>Sovelluksen sisäisten tilausten ja käyttöoikeuksien hallintaan.</li>
</ul>
<p>Emme käytä tietojasi mainontaan, profilointiin tai automaattiseen päätöksentekoon, jolla on sinuun oikeudellisia tai vastaavanlaisia merkittäviä vaikutuksia.</p>

<h2>4. Paikallisverkon käyttö</h2>
<p>Sovellus käyttää paikallista Wi-Fi-verkkoasi Apple TV -laitteiden löytämiseen mDNS:n avulla ja kommunikoi niiden kanssa Applen Companion-protokollalla. Tämä viestintä on tiukasti vertaisverkkoperusteista eikä koskaan kulje palvelimiemme kautta (emme käytä tähän taustapalvelimia).</p>

<h2>5. Tietojen jakaminen</h2>
<p>Emme myy, vuokraa tai jaa henkilötietojasi kolmansille osapuolille heidän omiin markkinointitarkoituksiinsa. Jaamme tietoja vain kohdassa 2.2 luetelluille palveluntarjoajille ja vain siinä laajuudessa, että ne voivat suorittaa palveluja puolestamme.</p>

<h2>6. Tietojen säilytys</h2>
<ul>
  <li><strong>Laitteen paritustiedot</strong>: säilyvät, kunnes poistat paritetun Apple TV:n Sovelluksessa tai poistat Sovelluksen.</li>
  <li><strong>Kaatumis- ja analytiikkatiedot</strong>: säilytetään Firebasen oletussäilytyksen mukaisesti (Analytics enintään 14 kuukautta; Crashlytics ~90 päivää).</li>
  <li><strong>Tilaustiedot</strong>: säilytetään niin kauan kuin Google Play ja sovellettava kirjanpitolaki edellyttävät.</li>
</ul>

<h2>7. Oikeutesi</h2>
<p>Lainkäyttöalueesta riippuen (esim. GDPR EU:ssa, CCPA Kaliforniassa) sinulla voi olla oikeus:</p>
<ul>
  <li>Saada pääsy meillä oleviin henkilötietoihisi.</li>
  <li>Pyytää tietojesi oikaisemista tai poistamista.</li>
  <li>Vastustaa tiettyä käsittelyä tai rajoittaa sitä.</li>
  <li>Peruuttaa suostumus milloin tahansa (esim. poistamalla Sovellus).</li>
</ul>
<p>Käytä näitä oikeuksia ottamalla yhteyttä alla olevaan sähköpostiosoitteeseen. Pyydä laitteeseesi liittyvien analytiikka- ja kaatumistietojen poistamista lähettämällä sähköposti otsikolla &ldquo;Data Deletion Request&rdquo;; käsittelemme pyynnön 30 päivän kuluessa.</p>

<h2>8. Lasten tietosuoja</h2>
<p>Aether TV ei ole suunnattu alle 13-vuotiaille lapsille (tai vastaavalle vähimmäisiälle lainkäyttöalueellasi). Emme kerää tietoisesti henkilötietoja lapsilta. Jos uskot, että lapsi on toimittanut meille henkilötietoja, ota yhteyttä, niin poistamme ne.</p>

<h2>9. Turvallisuus</h2>
<p>Kaikki viestintä Sovelluksen ja Apple TV:n välillä on päästä päähän salattua ChaCha20-Poly1305:llä avaimilla, jotka johdetaan Pair-Setupin (SRP-6a) ja Pair-Verifyn (Curve25519 ECDH + Ed25519) avulla. Viestintä kolmannen osapuolen palveluiden (Firebase, RevenueCat, Google Play) kanssa on salattu siirrossa TLS:llä.</p>

<h2>10. Kansainväliset tiedonsiirrot</h2>
<p>Kolmannen osapuolen käsittelijämme (Google, RevenueCat) saattavat käsitellä tietoja Yhdysvalloissa tai muissa maissa. Lain niin vaatiessa nämä toimittajat tukeutuvat mallisopimuslausekkeisiin tai vastaaviin suojatoimiin rajat ylittävissä siirroissa.</p>

<h2>11. Tämän käytännön muutokset</h2>
<p>Voimme aika ajoin päivittää tätä tietosuojakäytäntöä. Tällöin päivitämme tämän sivun yläosassa olevaa &ldquo;Viimeksi päivitetty&rdquo; -päivämäärää. Olennaiset muutokset tuodaan esiin Sovelluksessa tai Google Play -listauksessa.</p>

<h2>12. Yhteystiedot</h2>
<p>Jos sinulla on kysyttävää tästä tietosuojakäytännöstä tai tietojesi käsittelystä, ota meihin yhteyttä: <a href="mailto:arkin1614@gmail.com">arkin1614@gmail.com</a></p>

<footer class="legal">&copy; 2026 Aether TV. Aether TV ei ole yhteydessä Apple Inc.:hen. &ldquo;Apple TV&rdquo; ja &ldquo;tvOS&rdquo; ovat Apple Inc.:n tavaramerkkejä, jotka on rekisteröity Yhdysvalloissa ja muissa maissa.</footer>
`
};

AETHER_TRANSLATIONS.nb = {
  title: "Personvernerklæring – Aether TV",
  html: `
<h1>Personvernerklæring</h1>
<p class="updated">Aether TV · Sist oppdatert: 13. juni 2026</p>

<p>Denne personvernerklæringen beskriver hvordan Aether TV (&ldquo;Appen&rdquo;, &ldquo;vi&rdquo;) behandler informasjon når du bruker mobilapplikasjonen vår. Aether TV er en uavhengig tredjeparts fjernkontrollapp for Apple TV-enheter, og er ikke tilknyttet, godkjent eller sponset av Apple Inc.</p>

<h2>1. Sammendrag</h2>
<ul>
  <li>Vi <strong>krever ikke</strong> at du oppretter en konto.</li>
  <li>Vi <strong>selger ikke</strong> personopplysningene dine.</li>
  <li>Paringslegitimasjon for Apple TV lagres <strong>kun på enheten din</strong> (iOS Keychain / Android Keystore) og overføres aldri til oss.</li>
  <li>All kommunikasjon med Apple TV-en din skjer <strong>direkte over det lokale nettverket ditt</strong>; ingen ekstern server er involvert.</li>
  <li>Vi bruker Firebase (Crashlytics og Analytics) og RevenueCat for å holde appen stabil og administrere abonnementer.</li>
</ul>

<h2>2. Informasjon vi samler inn</h2>

<h3>2.1 Informasjon som bare lagres på enheten din</h3>
<p>Appen lagrer Apple TV-paringslegitimasjon (langlivede Ed25519-nøkler forhandlet under Pair-Setup) i operativsystemets sikre lagring (iOS Keychain eller Android Keystore). Disse opplysningene forlater aldri enheten din og er ikke tilgjengelige for oss.</p>

<h3>2.2 Informasjon samlet inn automatisk av tredjeparts SDK-er</h3>
<p>For å drive, forbedre og monetisere Appen integrerer vi følgende tredjeparts SDK-er:</p>
<table>
  <thead>
    <tr><th>Leverandør</th><th>Formål</th><th>Datakategorier</th></tr>
  </thead>
  <tbody>
    <tr><td>Google Firebase Crashlytics</td><td>Krasjdiagnostikk</td><td>Krasjstakksporing, enhetsmodell, OS-versjon, appversjon, installasjons-ID</td></tr>
    <tr><td>Google Firebase Analytics</td><td>Bruksanalyse (aggregert)</td><td>Anonyme apphendelser, enhetsmodell, OS-versjon, land, språk, IP-adresse (avkortet)</td></tr>
    <tr><td>RevenueCat</td><td>Abonnementsadministrasjon</td><td>Anonym bruker-ID, kjøpskvitteringer, entitlement-status</td></tr>
    <tr><td>Google Play Billing</td><td>Kjøp i appen</td><td>Kjøpstokens (knyttet til Google-konto; håndtert av Google)</td></tr>
  </tbody>
</table>
<p>Disse tjenestene kan behandle dataene dine i samsvar med sine egne personvernerklæringer: <a href="https://firebase.google.com/support/privacy">Firebase</a>, <a href="https://www.revenuecat.com/privacy">RevenueCat</a>, <a href="https://policies.google.com/privacy">Google Play</a>.</p>

<h3>2.3 Informasjon vi IKKE samler inn</h3>
<ul>
  <li>Navnet ditt, e-postadresse eller telefonnummer.</li>
  <li>Din nøyaktige eller omtrentlige posisjon.</li>
  <li>Kontaktene dine, bilder, mikrofon- eller kameradata.</li>
  <li>Nettverksidentifikatorer for enheter i det lokale nettverket ditt utover det som er nødvendig for at Appen skal fungere (dvs. adresser til de Apple TV-ene du eksplisitt har paret med).</li>
</ul>

<h2>3. Hvordan vi bruker informasjon</h2>
<ul>
  <li>For å levere Appens kjernefunksjonalitet (styre din parede Apple TV).</li>
  <li>For å diagnostisere krasj og forbedre stabilitet.</li>
  <li>For å forstå aggregerte bruksmønstre og prioritere funksjoner.</li>
  <li>For å administrere abonnementer og entitlements i appen.</li>
</ul>
<p>Vi bruker <strong>ikke</strong> informasjonen din til reklame, profilering eller automatisert beslutningstaking som har juridiske eller tilsvarende betydelige virkninger for deg.</p>

<h2>4. Lokal nettverkstilgang</h2>
<p>Appen bruker ditt lokale Wi-Fi-nettverk for å oppdage Apple TV-enheter via mDNS og kommunisere med dem ved hjelp av Apples Companion-protokoll. Denne kommunikasjonen er strengt peer-to-peer og går aldri gjennom våre servere (vi driver ingen backend-servere for denne funksjonen).</p>

<h2>5. Deling av data</h2>
<p>Vi selger, leier ikke ut eller deler personopplysningene dine med tredjeparter for deres egne markedsføringsformål. Vi deler data bare med tjenesteleverandørene i seksjon 2.2, og kun for at de skal utføre tjenester på våre vegne.</p>

<h2>6. Lagring av data</h2>
<ul>
  <li><strong>Paringslegitimasjon på enheten</strong>: lagres til du fjerner den parede Apple TV-en i Appen eller avinstallerer Appen.</li>
  <li><strong>Krasj- og analysedata</strong>: lagres i henhold til Firebases standardoppbevaring (opptil 14 måneder for Analytics; ~90 dager for Crashlytics).</li>
  <li><strong>Abonnementsdata</strong>: lagres så lenge det kreves av Google Play og gjeldende regnskapslovgivning.</li>
</ul>

<h2>7. Rettighetene dine</h2>
<p>Avhengig av jurisdiksjonen din (f.eks. GDPR i EU, CCPA i California) kan du ha rett til:</p>
<ul>
  <li>Tilgang til personopplysningene vi har om deg.</li>
  <li>Be om retting eller sletting av dataene dine.</li>
  <li>Innvende mot eller begrense visse typer behandling.</li>
  <li>Trekke tilbake samtykke når som helst (f.eks. ved å avinstallere Appen).</li>
</ul>
<p>For å utøve disse rettighetene, kontakt oss på e-postadressen nedenfor. For å be om sletting av analyse- og krasjdata knyttet til enheten din, send en e-post med emnet &ldquo;Data Deletion Request&rdquo;; vi behandler den innen 30 dager.</p>

<h2>8. Barns personvern</h2>
<p>Aether TV er ikke rettet mot barn under 13 år (eller tilsvarende minstealder i din jurisdiksjon). Vi samler ikke bevisst inn personopplysninger fra barn. Hvis du tror et barn har gitt oss personopplysninger, kontakt oss, så sletter vi dem.</p>

<h2>9. Sikkerhet</h2>
<p>All kommunikasjon mellom Appen og Apple TV-en din er ende-til-ende-kryptert med ChaCha20-Poly1305, med nøkler avledet via Pair-Setup (SRP-6a) og Pair-Verify (Curve25519 ECDH + Ed25519). Kommunikasjon med tredjepartstjenester (Firebase, RevenueCat, Google Play) er kryptert under overføring med TLS.</p>

<h2>10. Internasjonale dataoverføringer</h2>
<p>Våre tredjepartsbehandlere (Google, RevenueCat) kan behandle data i USA eller andre land. Der loven krever det, baserer disse leverandørene seg på standard kontraktklausuler eller tilsvarende sikkerhetstiltak for grenseoverskridende overføringer.</p>

<h2>11. Endringer i denne erklæringen</h2>
<p>Vi kan oppdatere denne personvernerklæringen fra tid til annen. Når vi gjør det, oppdaterer vi datoen &ldquo;Sist oppdatert&rdquo; øverst på siden. Vesentlige endringer fremheves i Appen eller i Google Play-oppføringen.</p>

<h2>12. Kontakt</h2>
<p>Har du spørsmål om denne personvernerklæringen eller hvordan vi håndterer dataene dine, ta kontakt på: <a href="mailto:arkin1614@gmail.com">arkin1614@gmail.com</a></p>

<footer class="legal">&copy; 2026 Aether TV. Aether TV er ikke tilknyttet Apple Inc. &ldquo;Apple TV&rdquo; og &ldquo;tvOS&rdquo; er varemerker for Apple Inc., registrert i USA og andre land.</footer>
`
};

AETHER_TRANSLATIONS.sv = {
  title: "Integritetspolicy – Aether TV",
  html: `
<h1>Integritetspolicy</h1>
<p class="updated">Aether TV · Senast uppdaterad: 13 juni 2026</p>

<p>Denna integritetspolicy beskriver hur Aether TV (&ldquo;Appen&rdquo;, &ldquo;vi&rdquo;) hanterar information när du använder vår mobilapp. Aether TV är en oberoende fjärrkontrollsapp från tredje part för Apple TV-enheter och är inte ansluten till, stödd av eller sponsrad av Apple Inc.</p>

<h2>1. Sammanfattning</h2>
<ul>
  <li>Vi <strong>kräver inte</strong> att du skapar ett konto.</li>
  <li>Vi <strong>säljer inte</strong> dina personuppgifter.</li>
  <li>Apple TV-parkopplingsuppgifter lagras <strong>endast på din enhet</strong> (iOS Keychain / Android Keystore) och överförs aldrig till oss.</li>
  <li>All kommunikation med din Apple TV sker <strong>direkt över ditt lokala nätverk</strong>; ingen fjärrserver är inblandad.</li>
  <li>Vi använder Firebase (Crashlytics och Analytics) och RevenueCat för att hålla appen stabil och hantera prenumerationer.</li>
</ul>

<h2>2. Information vi samlar in</h2>

<h3>2.1 Information som lagras endast på din enhet</h3>
<p>Appen lagrar Apple TV-parkopplingsuppgifter (långlivade Ed25519-nycklar som förhandlas under Pair-Setup) i operativsystemets säkra lagring (iOS Keychain eller Android Keystore). Dessa uppgifter lämnar aldrig din enhet och är inte tillgängliga för oss.</p>

<h3>2.2 Information som samlas in automatiskt av tredjeparts-SDK:er</h3>
<p>För att driva, förbättra och tjäna pengar på Appen integrerar vi följande tredjeparts-SDK:er:</p>
<table>
  <thead>
    <tr><th>Leverantör</th><th>Syfte</th><th>Datakategorier</th></tr>
  </thead>
  <tbody>
    <tr><td>Google Firebase Crashlytics</td><td>Kraschdiagnostik</td><td>Kraschstackspår, enhetsmodell, OS-version, appversion, installations-ID</td></tr>
    <tr><td>Google Firebase Analytics</td><td>Användningsanalys (aggregerad)</td><td>Anonyma apphändelser, enhetsmodell, OS-version, land, språk, IP-adress (förkortad)</td></tr>
    <tr><td>RevenueCat</td><td>Prenumerationshantering</td><td>Anonymt användar-ID, köpkvitton, entitlement-status</td></tr>
    <tr><td>Google Play Billing</td><td>Köp i appen</td><td>Köptokens (kopplade till Google-konto; hanteras av Google)</td></tr>
  </tbody>
</table>
<p>Dessa tjänster kan behandla dina uppgifter enligt sina egna integritetspolicyer: <a href="https://firebase.google.com/support/privacy">Firebase</a>, <a href="https://www.revenuecat.com/privacy">RevenueCat</a>, <a href="https://policies.google.com/privacy">Google Play</a>.</p>

<h3>2.3 Information vi INTE samlar in</h3>
<ul>
  <li>Ditt namn, din e-postadress eller ditt telefonnummer.</li>
  <li>Din exakta eller ungefärliga plats.</li>
  <li>Dina kontakter, foton, mikrofon- eller kameradata.</li>
  <li>Nätverksidentifierare för enheter i ditt lokala nätverk utöver vad som krävs för att Appen ska fungera (dvs. adresser till de Apple TV-enheter du uttryckligen parkopplat med).</li>
</ul>

<h2>3. Hur vi använder information</h2>
<ul>
  <li>För att leverera Appens kärnfunktionalitet (styra din parkopplade Apple TV).</li>
  <li>För att diagnostisera krascher och förbättra stabiliteten.</li>
  <li>För att förstå aggregerade användningsmönster och prioritera funktioner.</li>
  <li>För att hantera prenumerationer och entitlements i appen.</li>
</ul>
<p>Vi använder <strong>inte</strong> din information för reklam, profilering eller automatiserat beslutsfattande som har rättsliga eller liknande betydande konsekvenser för dig.</p>

<h2>4. Åtkomst till lokalt nätverk</h2>
<p>Appen använder ditt lokala Wi-Fi-nätverk för att upptäcka Apple TV-enheter via mDNS och kommunicera med dem med hjälp av Apples Companion-protokoll. Denna kommunikation är strikt peer-to-peer och passerar aldrig våra servrar (vi driver inga backend-servrar för denna funktion).</p>

<h2>5. Delning av data</h2>
<p>Vi säljer, hyr inte ut eller delar dina personuppgifter med tredje part för deras egna marknadsföringsändamål. Vi delar endast data med leverantörerna i avsnitt 2.2, och endast för att de ska kunna utföra tjänster för vår räkning.</p>

<h2>6. Lagring av data</h2>
<ul>
  <li><strong>Parkopplingsuppgifter på enheten</strong>: lagras tills du tar bort den parkopplade Apple TV-enheten i Appen eller avinstallerar Appen.</li>
  <li><strong>Krasch- och analysdata</strong>: lagras enligt Firebases standardretention (upp till 14 månader för Analytics; ~90 dagar för Crashlytics).</li>
  <li><strong>Prenumerationsuppgifter</strong>: lagras så länge som krävs av Google Play och tillämplig bokföringslag.</li>
</ul>

<h2>7. Dina rättigheter</h2>
<p>Beroende på din jurisdiktion (t.ex. GDPR inom EU, CCPA i Kalifornien) kan du ha rätt att:</p>
<ul>
  <li>få tillgång till de personuppgifter vi har om dig,</li>
  <li>begära rättelse eller radering av dina uppgifter,</li>
  <li>invända mot eller begränsa viss behandling,</li>
  <li>när som helst återkalla samtycke (t.ex. genom att avinstallera Appen).</li>
</ul>
<p>För att utöva dessa rättigheter, kontakta oss på e-postadressen nedan. För att begära radering av analys- och kraschdata kopplade till din enhet, skicka ett e-postmeddelande med ämnet &ldquo;Data Deletion Request&rdquo;; vi behandlar det inom 30 dagar.</p>

<h2>8. Barns integritet</h2>
<p>Aether TV är inte riktad till barn under 13 år (eller motsvarande lägsta ålder i din jurisdiktion). Vi samlar inte medvetet in personuppgifter från barn. Om du tror att ett barn har lämnat personuppgifter till oss, kontakta oss så raderar vi dem.</p>

<h2>9. Säkerhet</h2>
<p>All kommunikation mellan Appen och din Apple TV är end-to-end-krypterad med ChaCha20-Poly1305, med nycklar som härleds via Pair-Setup (SRP-6a) och Pair-Verify (Curve25519 ECDH + Ed25519). Kommunikation med tredjepartstjänster (Firebase, RevenueCat, Google Play) är krypterad vid överföring med TLS.</p>

<h2>10. Internationella dataöverföringar</h2>
<p>Våra tredjepartsbehandlare (Google, RevenueCat) kan behandla data i USA eller andra länder. Där lagen kräver det stödjer sig dessa leverantörer på standardavtalsklausuler eller likvärdiga skyddsåtgärder för gränsöverskridande överföringar.</p>

<h2>11. Ändringar av denna policy</h2>
<p>Vi kan uppdatera denna integritetspolicy från tid till annan. När vi gör det reviderar vi datumet &ldquo;Senast uppdaterad&rdquo; högst upp på sidan. Väsentliga ändringar markeras i Appen eller på Google Play-sidan.</p>

<h2>12. Kontakt</h2>
<p>Om du har frågor om denna integritetspolicy eller om hur vi hanterar dina uppgifter, kontakta oss på: <a href="mailto:arkin1614@gmail.com">arkin1614@gmail.com</a></p>

<footer class="legal">&copy; 2026 Aether TV. Aether TV är inte ansluten till Apple Inc. &ldquo;Apple TV&rdquo; och &ldquo;tvOS&rdquo; är varumärken som tillhör Apple Inc., registrerade i USA och andra länder.</footer>
`
};
