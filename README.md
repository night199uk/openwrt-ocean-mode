# Ocean Mode for OpenWrt

**Save data. Stay connected. Keep the services you rely on.**

Ocean Mode is a simple on/off switch for your OpenWrt router. Turn it on
offshore to keep only the apps and services you choose. Turn it off at the dock
to return to normal internet.

- [Install Ocean Mode](#installation)
- [Use Ocean Mode day to day](#using-ocean-mode-day-to-day)
- [Request a service or report a bug](https://github.com/night199uk/openwrt-starlink-offshore/issues)
- [Buy me a coffee](https://www.buymeacoffee.com/night199uk)

## What Ocean Mode does

Satellite data is expensive and slow. Ocean Mode helps by stopping everything
you do not need, so the services you do need stay usable.

- **Save data.** Background updates, syncing, and distracting apps are blocked
  when Ocean Mode is on.
- **Keep essentials working.** Choose weather, charts, safety, and messaging
  services before you leave the dock.
- **One switch.** Turn Ocean Mode on when you are offshore being billed per GB,
  and off when you return.
- **Peace of mind.** Your normal router settings are saved and restored when
  Ocean Mode is turned off.
- **Your own services.** Add extra domain names under **Custom Domains** if
  something you need is missing, or
  [request it on GitHub](https://github.com/night199uk/openwrt-starlink-offshore/issues).

While Ocean Mode is on, the router's firewall page shows a warning. That is
normal. Open **Services → Ocean Mode** to change the settings.

## Supported routers

We currently recommend [GL.iNet](https://www.gl-inet.com/) routers for Ocean
Mode. They are cost-effective, highly configurable, and many models are based
on OpenWrt.

Ocean Mode is designed to work on **any OpenWrt-enabled router**, not only
GL.iNet. GL.iNet stock firmware based on OpenWrt 21.02 is supported on an
experimental basis. If you test Ocean Mode on another router, please
[open an issue](https://github.com/night199uk/openwrt-starlink-offshore/issues)
with the router model and OpenWrt version so we can add it to the supported
list.

## Installation

### Before you start

- You need the administrator password for your router.
- You need a working internet connection to install the package.
- You should be able to log in to the router and turn Ocean Mode off again.
- Test Ocean Mode at the dock before relying on it offshore.

If you are not comfortable with router settings, ask the person or company that
supplied your router, or a technical friend, to help. Do not guess: installing
the wrong package can interrupt your connection.

### Step 1: Find your OpenWrt version

This tells you which install instructions to use.

1. Open your router's admin page in a web browser. Common addresses are
   `http://192.168.1.1` or `http://192.168.8.1`.
2. Log in with the router administrator password.
3. If you see the standard OpenWrt interface, open **Status → Overview** or
   **System → System** and look for the OpenWrt version near the top.
4. Write down the first two numbers, for example **25.12**, **24.10**,
   **23.05**, or **22.03**.

If you see the GL.iNet admin panel instead of the standard OpenWrt screen, you
likely have GL.iNet stock firmware based on OpenWrt 21.02. Choose the
**GL.iNet stock 21.02** option below. It is experimental, so test it carefully.

If you cannot find the version, stop and ask for help. Choosing the wrong
installer can stop your router from working correctly.

### Step 2: Choose your version

| What you see | Use this option |
|---|---|
| OpenWrt 25.12 or newer | OpenWrt 25.12 or newer |
| Development snapshot | OpenWrt 25.12 or newer, using the snapshot feed |
| OpenWrt 24.10 | OpenWrt 24.10 |
| OpenWrt 23.05 | OpenWrt 23.05 |
| OpenWrt 22.03 | OpenWrt 22.03 |
| GL.iNet stock firmware (21.02) | GL.iNet stock 21.02 (experimental) |
| Standard OpenWrt 21.02 | Ask for help before installing (not currently tested) |
| Anything older, or you are unsure | Ask for help before installing |

### Step 3: Install Ocean Mode

Open the matching section below and copy the whole command block into your
router's terminal. This is the technical part of the installation. If you do
not know how to connect to your router's command line, ask your router supplier
or a technical friend for help.

<details>
<summary><strong>OpenWrt 25.12 or newer</strong></summary>

This is the current OpenWrt release. Use this if your version starts with 25.12
or a newer number.

```sh
wget -O /etc/apk/keys/starlink-ocean-mode.pem \
  https://starlink.problem-child.org/keys/apk.pem
mkdir -p /etc/apk/repositories.d
echo 'https://starlink.problem-child.org/25.12/apk/packages.adb' \
  >> /etc/apk/repositories.d/customfeeds.list
apk update
apk add luci-app-ocean-mode
```

Development snapshot users: replace `/25.12/apk/packages.adb` with
`/snapshot/apk/packages.adb`.

</details>

<details>
<summary><strong>OpenWrt 24.10</strong></summary>

```sh
wget -O /tmp/opkg.pub https://starlink.problem-child.org/keys/opkg.pub
mkdir -p /etc/opkg/keys
cp /tmp/opkg.pub /etc/opkg/keys/6ce1a4d34ec5fb7c
echo 'src/gz ocean_mode https://starlink.problem-child.org/24.10/opkg' \
  >> /etc/opkg/customfeeds.conf
opkg update
opkg install luci-app-ocean-mode
```

</details>

<details>
<summary><strong>OpenWrt 23.05</strong></summary>

```sh
wget -O /tmp/opkg.pub https://starlink.problem-child.org/keys/opkg.pub
mkdir -p /etc/opkg/keys
cp /tmp/opkg.pub /etc/opkg/keys/6ce1a4d34ec5fb7c
echo 'src/gz ocean_mode https://starlink.problem-child.org/23.05/opkg' \
  >> /etc/opkg/customfeeds.conf
opkg update
opkg install luci-app-ocean-mode
```

</details>

<details>
<summary><strong>OpenWrt 22.03</strong></summary>

```sh
wget -O /tmp/opkg.pub https://starlink.problem-child.org/keys/opkg.pub
mkdir -p /etc/opkg/keys
cp /tmp/opkg.pub /etc/opkg/keys/6ce1a4d34ec5fb7c
echo 'src/gz ocean_mode https://starlink.problem-child.org/22.03/opkg' \
  >> /etc/opkg/customfeeds.conf
opkg update
opkg install luci-app-ocean-mode
```

</details>

<details>
<summary><strong>GL.iNet stock 21.02 (experimental)</strong></summary>

GL.iNet stock firmware is a customized version of OpenWrt 21.02. This
installer is experimental on that firmware. Test it carefully and make sure you
can restore access to the router before relying on it offshore.

```sh
wget -O /tmp/opkg.pub https://starlink.problem-child.org/keys/opkg.pub
mkdir -p /etc/opkg/keys
cp /tmp/opkg.pub /etc/opkg/keys/6ce1a4d34ec5fb7c
echo 'src/gz ocean_mode https://starlink.problem-child.org/21.02-glinet/opkg' \
  >> /etc/opkg/customfeeds.conf
opkg update
opkg install luci-app-ocean-mode
```

</details>

### Step 4: Turn on Ocean Mode

1. Open your router's admin page again.
2. Go to **Services → Ocean Mode**.
3. Turn on **Ocean Mode**.
4. Tick the services you need: weather, charts, safety, messaging, and so on.
5. Click **Save & Apply**.
6. If a service you need is missing, add its domain name under **Custom
   Domains**, or
   [request it on GitHub](https://github.com/night199uk/openwrt-starlink-offshore/issues).
7. Test the apps you rely on. If something essential is still missing, turn
   Ocean Mode off, add the service or domain, and turn it back on.

When Ocean Mode is on, websites and apps you did not select will stop working.
That is intentional. It is how Ocean Mode saves data.

## Using Ocean Mode day to day

- **Leaving the dock:** turn Ocean Mode on after you have checked the weather
  and downloaded your charts.
- **At anchor or in port:** turn Ocean Mode off when you need normal internet
  again.
- **Important:** do a quick test at the dock before you leave. Make sure the
  weather, charts, and messaging services you rely on still work.
- The router's firewall page shows a warning while Ocean Mode is on. That is
  normal.

## Custom domains and new services

Use **Custom Domains** in the Ocean Mode page to allow any domain that is not
already in the built-in list. Enter the base domain, for example
`example.com`. Subdomains are included automatically.

If a service should be added for everyone, please
[open an issue](https://github.com/night199uk/openwrt-starlink-offshore/issues)
with the service name and its domain names. Bug reports are welcome there too.

## Updating Ocean Mode

Turn Ocean Mode off first. While it is on, the router blocks the update server
to save data.

OpenWrt 25.12 or newer:

```sh
apk update
apk add --upgrade luci-app-ocean-mode
```

OpenWrt 24.10 and earlier:

```sh
opkg update
opkg upgrade luci-app-ocean-mode
```

## If something goes wrong

- **You cannot reach a website:** it may not be on your selected list. Turn
  Ocean Mode off and check.
- **You need to update Ocean Mode:** turn Ocean Mode off first.
- **You cannot log in to the router:** use the router's normal recovery method
  or ask for help. Do not reinstall firmware unless you are sure what you are
  doing.
- **You are not sure which version you have:** stop and ask before installing.
- **Something is broken or a service is missing:**
  [open an issue on GitHub](https://github.com/night199uk/openwrt-starlink-offshore/issues)
  and include your router model, OpenWrt version, and what you tried.

## Getting help

- Issue tracker:
  <https://github.com/night199uk/openwrt-starlink-offshore/issues>
- Email: <chris+starlink@problem-child.org>

## Support the project

If Ocean Mode is useful to you, you can
[buy me a coffee](https://www.buymeacoffee.com/night199uk).

## For developers

The remainder of this README covers building and publishing the package. Most
users do not need it.

### How it works

Ocean Mode is an architecture-independent LuCI package. It contains JavaScript,
shell, UCI, and JSON only; it does not contain compiled code or kernel modules.

When enabled, Ocean Mode:

- Restricts forwarded traffic to essential TCP ports and selected service
  ports.
- Allows DNS resolution only for the services selected in LuCI.
- Returns NXDOMAIN for DNS names outside the selected service allowlist.
- Supports user-defined custom domains in the DNS allowlist.
- Shows a warning banner on Status → Firewall while Ocean Mode is enabled.
- Saves `/etc/config/dhcp` before changing dnsmasq configuration and restores it
  when disabled.

The runtime detects the installed firewall implementation rather than relying
only on the OpenWrt release number:

- `fw4` plus `nft`: uses a separate nftables table.
- `fw3` plus `iptables`: uses a separate iptables chain, including an IPv6
  chain when `ip6tables` is available.

The package fails closed if neither backend is available.

### Package layout

```text
htdocs/luci-static/resources/view/ocean_mode.js   LuCI page
root/etc/config/ocean-mode                        UCI defaults
root/etc/init.d/ocean-mode                        procd service
root/usr/libexec/ocean-mode                       firewall and DNS runtime
root/usr/share/luci/menu.d/                       menu entries
root/usr/share/rpcd/acl.d/                        LuCI permissions
root/usr/share/ucode/luci/template/status/        firewall page warning
```

Build and repository tooling is maintained separately in the shared
[openwrt-repo](https://github.com/night199uk/openwrt-repo) project.
