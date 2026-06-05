/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product } from './types.ts';

export const PRODUCTS: Product[] = [
  // Whiskies
  {
    id: 'rs-180',
    name: 'Royal Stag',
    size: '180ml',
    category: 'Whiskies',
    price: 300,
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLtzkBtiUaZGtHmD7aqZdhqWFC1wUnerCeNbReMnxBY2L_J24O1JjD-jOHeEYxNxwqmgW5AT7UI_kIEmicA6j9bNMZywH7G4sIbvafCfiE6Z9gII0dtwwPNoSWQypWAGbJy7KD36fgT0DqRqaFz5PolqRC_JVAXolJvhBJA1ymy05lY_uoEvLXji8pMrlA2O_fSVEhKDSM8wuvJD8ruYa-tNJy6mb-nuvHFmJVjOC8VM2LeB87nYYL_hXQcF'
  },
  {
    id: 'rs-375',
    name: 'Royal Stag',
    size: '375ml',
    category: 'Whiskies',
    price: 480,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuALLWvH6KCWlofb5XhKnm5YtbCwQbOxM_w_ra0aJ05Qr6QdtrerHmcgotwy98_XD7csZR5-3Dn88avadJG0D7WoGKk4tPPcJLxH1d56BBe7G5wQ5_yLkgB0V6oCl-yE0sQB5H1NjbdPi2GuG3FBRbrxjMNQfUEVehmW8eYeabFhj4q4JyBNn7W4DQX8ilVWcWWCQ2_RZt4DBFTOtHVLpz5B4gePoh4-aEdnFraDpNaI35JB9WGZJOOYylx1ln6I6xzrnQXzmScOm7AN'
  },
  {
    id: 'rs-750',
    name: 'Royal Stag',
    size: '750ml',
    category: 'Whiskies',
    price: 820,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDF_K1wZwHKzwHzn-umXdvLxyQP3mQhkucXNP80n-rI7VlK9a2JmxwtM3kCXQImnTG7p9Ld0RqBE8DzhM0B7cgioiLnQevXCwmDWMo-XF4biWWd5moo0RIzcHGfuSU_8KEH6fq1Nkc4oSps7C3nJeimB6a2cCbzG8xVeohxnovlSAoLZwkipXERbkPZ2CSXLexK88npTVT2i2UI5vU1JEHe3y50EvoK9HiMu4wOb9DasUl11QcLsMITPK4gdfuB7sUKzFRPfyO5ad1i'
  },
  {
    id: 'md-180',
    name: "McDowell's No.1",
    size: '180ml',
    category: 'Whiskies',
    price: 290,
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLtEfvWF4GnD5iB4Bpi8rk8PJCu0Ub57fP3mqQuWXe22b8755DpFHiXN098vOtSNfy6_iCIArodXxru6QBth4bzqkfeox5C6hJDbYISiT9wzpF5HK9cCgHWBCOjaxZde0eMnr9UmQBQ7Z1kMAFafJ_fFFDMsNPGnuTuhAG5lh04SX7V-uyMzG8tTzsbvWoEMmBIqiE6itVpLGHSPh0nqmxfaZSu1lLhC7Po7ycvW0AgWgpdi1SKWcgC6Nazr'
  },
  {
    id: 'bp-180',
    name: 'Blenders Pride',
    size: '180ml',
    category: 'Whiskies',
    price: 400,
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLu2ayrliOMWXOKKQ9vla6M-SU91zHKpRPqnXauQsdmO1qOieV2kRATZ18NkJ81KY071-g0QtXyEStKdZfzWwbaRAHuMMOjADLtCukEQtVPlTID2aSMEQ6tYb78oE9-igNzRuaZIxZpZcnPLPzZ9Kh8ZmWI91AuudVKAOYJ1I12L0qJ87dZvuvQ7NsJVpMDV-6QrCYK7wrsAXjwoB36m8Ly_XCrzUbtDDuN9PIeoWze-QTRJvxuuao2Tzb8f'
  },
  {
    id: 'bp-750',
    name: 'Blenders Pride',
    size: '750ml',
    category: 'Whiskies',
    price: 1220,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDo1YO55WsrcwtmtAX79WWE_aLybcjW8Gl5LT7KhGLB0knodp0Sdg_LYWWgPv3zNVwvc2ya9XU1yWA0jM9uLsifo0IFHtP3nZZuvWOAUOsDrCanloiU1-YybUHTD82l_jnhQor8V3XWCjrUHmXAgKC-eIM5CqD_ZjyZOgKbw6x9NUND5YpOwvt5cjoJOw7tfe58KMoDzbjCE2W3ftkpfZxXl8sa4yeKCbOV1GGd5yMuW5u0HuVCReflRZdUnLAb_fALSNaXV5vv9meI'
  },
  {
    id: 'sig-750',
    name: 'Signature',
    size: '750ml',
    category: 'Whiskies',
    price: 1320,
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLvRbOBN5CnqkvG8WdLxtOQvLjUbHm-qap7mXNmhoX86XYTBAkBrSLkqhrnAE2-O_faBOyLF-PFsL4i0T_OUc5eerDb5Mag6fgwPCiw9A5783mjPCaMbBo9ks3pJWXidiEKXrqGy81iVgbr27S33WVYJl_ZylKL6kF6D1IhVL0tNPgzFIrdFpaSyQ0icVKtyHrFcj2DA1W9uib43rxiYipGiVydRRcbzwSZCfgyAIi8fq7uIVIOI-ulq5S0'
  },
  {
    id: 'bd-750',
    name: 'Black Dog',
    size: '750ml',
    category: 'Whiskies',
    price: 1920,
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLvkHpHcz6jop0dtjp3iGOZHnqwGCzIz6GMmJiEGMUxY0StkHk19leB_TYkNtbSZ0C-UgEUhd9edDZrwERL4Hsi0CFiqfoQsKbYu7SHA10OrjfVf-YutlKnyHqSc5aoYCgFUr-lrj7lGfPX7fA0hXVkp5CdyemKSPa7ZkNTi1r9A9kT1IMthZzryjkpkB029by6RgFHb38HeJkhAgjD0LbX-vSHDxtZOYCdHmGYafDP1W6hDDBYrs68-XiMG'
  },
  {
    id: 'tch-750',
    name: "Teacher's",
    size: '750ml',
    category: 'Whiskies',
    price: 2120,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsCMt-HCoEmNavL5vhnAimd51nzVK08SoTGTIO1W0LXGwujSnmUjmr4Wecd_ofpmS5GjJg7HtUJuFzFQ_O-RCfdlH-lRPLJoadQPT-fnfAS3_snjtmZ1OIwaNBh2UXIpBM_0vnsW6zIZEV6TZciHr6p5spKi5dBBqsMZ41SoEeROt_9u8tCCvpEYAudoJLrO5SXFU4qcowDQwArnXtGk_UiLDhpcn2bScpyb3Xs9Fm0KUwB0FVLFZoD4Ilp3wwRBwJ7a1XVtHVjcN3'
  },

  // Rum
  {
    id: 'om-180',
    name: 'Old Monk',
    size: '180ml',
    category: 'Rum',
    price: 280,
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLsttPhk3WmzHqpnmE3PZhnxgx5u5M46kziZ00JNH-L8SPUCeC9-pKfKmJuN44YcXFlqVJ_wbXdlvCgL074L1syUfrcwWqWP9G4BOf4tAcrnTPjlXXrCWFemajK2nbtwCmgYuNtbU50AsfyLlA5aZg6spDlErYhcM0zhpRHl8tTSePTiPkoBosEGavttkoJ18mHfsr_1ZapuQKwD9dGrl_zmASjuPPYij0bl3dkhejFfy979W1aYeJmp8U8'
  },
  {
    id: 'om-375',
    name: 'Old Monk',
    size: '375ml',
    category: 'Rum',
    price: 440,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkqhfLLuTlWfWoKiQFT-pY6cMI9rHxJLkABugxTvOfIggsbL36NRZRX4RgyrQTfEcD4q1utZ1w0h0rZC26xmlGVZPzV4-BYuOq2RxD1RrkmTJoXoD3wfXuYSL-YAlUZb-qPJ_AoCamblmfAg4LtpqN23DdPHCQuLDpdps5GBwC0RbrB6BlLftNGTAlfnWf7VY2xSsKQSxaySsyiefjPu_EpjU0WpDB4RcgBDRErxMwx4dczRbhz4cuYmSzbhF-GfkI1_ikzckaIat2'
  },
  {
    id: 'om-750',
    name: 'Old Monk',
    size: '750ml',
    category: 'Rum',
    price: 740,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBjb_uETEmyA4W_vX3q2cvAg3wCxf1HujS0wtGRq_kBBdQLhiWf5rX9MAuJE371MnIBKQBk3cnTEHfr7vtJ2jfr_vixa8uX2piYdqnWEsUstXKYN30Oj22tpkx7Dk_NBYs9nhUY461qAelSi26t0G617Nq7yfZK6lTO5u8CaBeYckzPprr5y57N0knqi5uYhNFLlhK0M5zpNSpj5iqqtOg4I2uq076LVKS6u_AkSfp6j6cF-EZ6QWpKTRROfHduPFu1l5LX4JCTzoqS'
  },
  {
    id: 'bac-750',
    name: 'Bacardi White Rum',
    size: '750ml',
    category: 'Rum',
    price: 1520,
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLtVi6m7QpMD24YPr5XIDRfz3CaQjn-NoMpiCKa_qFU-Zemt1OBAv0Xu6z6qsxMRDD9EBRwqttO7kK8FM4BGVYDWXTOlGpLgGiyUbaess-N89ri_aHOMSn48-8QP0air0n_cmuo3H1LJogsmKeEt-kqXGOfsmj_WLwCPnsgMZ1xSS0caQrLRzgUOtuvTE1H_W3yt0KlQhEUKpsEODrfezHY0TP3TA87GBE9mPegWLuD7O0zFG5cRDThXBRI'
  },

  // Vodka
  {
    id: 'mm-180',
    name: 'Magic Moments',
    size: '180ml',
    category: 'Vodka',
    price: 300,
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLsSMh_dSh220mlRsegR4cLCADfUrZwOxnIbB0GEy_xeGh5evouGMZ398_xTg2i3Z15xt09BcZLEniu91G7UYQvkty6mI6A43dLKWMZ5cpJmbQw5XkBjWR6L8tvDHWVV7Yx4u5RbVFug3yQTQ6kc0b_233jFMkf8-SAnLCXCAYtSzMa34h7SxP7b9lbsZR50iYx_EUhEt_ZYNPhIxTR7lod_SCdwHp9ahHIQTHVl51wpKmyfoVice_sfoz3_'
  },
  {
    id: 'mm-750',
    name: 'Magic Moments',
    size: '750ml',
    category: 'Vodka',
    price: 820,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDwqtVGDHBKvlmAVPP80LY3QV0S04PfZxZK85PUg_x9yVgC6y3rWKMSvF6f2Fr2w01s6rGaPiW5GlsBS-ggXdV5GsSE6-kbUjKiKP7pxJD6vVOzfNJgMxMACU496otJcdeTblc-FtEaZno-ZYs7L-iFMGH0nSzzdxnZLQNJjf6ApZnoRKR0qz9RCghEk1S6EnYHgW4-rX_eyEQLJMlo5dvyn8KCwPcu67QfR7hJGczwVl7tkZOPPbPJJLo1wIxlwl8oSFxt6WYZ3iDF'
  },
  {
    id: 'sm-750',
    name: 'Smirnoff',
    size: '750ml',
    category: 'Vodka',
    price: 1220,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbvarh4Zf5SjzeosSBbPxM-32XTJki61t2jhHLPBnTCK_WWyKpdn5Bn6lZxVMbrntw28tPNaikfsKNH4HUm9aikQ3Gwc1I2eM5lYzNFirxpPUPfsARbMFAOmVn2_ifoqAHALN_CsAF51HCEuy-JGUI4ItXyvm3N5iqdZ4sQq-c2LovhJl4tcprn3OBo9JYkfFy60bJGpLSJS57zRLG1UHuET1QnqSO1BAPpmDh9Mn1yNdGxQBCw4_f3s5JL7-UW5DlZ7UZ7CVoWZeD'
  },
  {
    id: 'abs-750',
    name: 'Absolut',
    size: '750ml',
    category: 'Vodka',
    price: 1920,
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLsryZQNyNjrAGt6wR5qUI85aZU0Hqy_K5BOwpn00k8TygyetlpZR85b4KmmOraIKJ5GECisZ3x5AbDA_dBIuSeMQuxqR5Sl0n5DqinArnfkwHyihUjOB7IySoI8Rv7RCJ0GR55oHIydCE6JQabB8-3cEBS_KF-zj99K-kqiot1ZfRPvubRtUxmFIK85DvCd8cVAt5iqwIfno1ljmjfC_Wb8WPASY9WlwOzvRH2ojoeDSnOdwC8AdNkFrWQ'
  },

  // Brandy
  {
    id: 'mh-180',
    name: 'Mansion House',
    size: '180ml',
    category: 'Brandy',
    price: 300,
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLsEFpIJkGb3cYnsWHNJL6VC-_gs1iVCZmyJ0JYvk9rh7ndkhOwNCyYrAB5MUJ4bGoGfPsfu26CtX0oOUiO0BZNkBGiIzk-BthIqROLzPNbiWxklMpjmGqFNKd-G1x8BEsuPTYe7yKb7dfTF1zIsYJGXZy8WNeTeI5mgXUVr9AOxj0F8FHtOeAb0iciHgk2vYqTuVZUjJveLONrCdk7OFRu-O8izpMQ7By5Pcau6V6kOM8REEoro_An3J9s'
  },
  {
    id: 'mh-750',
    name: 'Mansion House',
    size: '750ml',
    category: 'Brandy',
    price: 820,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCEc8eqmhvPgHMqQsfgI6TJsgHFzkxllrSiicnWfw5yUHVnU4h1b7Cm9l3jKUGJG7C1eW89N5M2VyAbsFmv1XNro5zooCT5m_SSRvj1iQu0eY2YKv__ozxImMrAgebYyTpclSnjAkcf7_phTsJPt_IR9LDPYJiqUPWAvNkhw7xbGPDwy-xNV6LNIDA8DE81DjusYXqNuYsW3N8E6DY72Cn0hcDoaG8N09AI1UHn4OeMJCBEPZ2t8KrMAer4XdtdHU0CRxogaiZEywCj'
  },
  {
    id: 'hb-750',
    name: 'Honey Bee',
    size: '750ml',
    category: 'Brandy',
    price: 770,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAE_Vc_v78ySOUjURD7cZ4-Xc4oyMKzOq0mRbEQdqT9nH7WUgltPV8id6pBAHQXLTk3HXrthoYe5INXfzAC1jltmKb4Csw9WRf5-rpQg9MLfc8gpZ_g_0bj4bTPjiyqYNqYUmB-GDLcpnpUrKjNyZoxFgwKEHgLhrptIP9T8PN7HUN8WKhveyFhVacl43LhgnX6QZhq3NiqqprclOVPDxyYY-q48jkJLOHk2lAISmrJJ6C9twu5fOUFat2XE8TYDy2nYXclMX6yGW4t'
  },
  {
    id: 'mrp-750',
    name: 'Morpheus',
    size: '750ml',
    category: 'Brandy',
    price: 1320,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuChlBC1hp0bAaAC8qhkYayUxTYgteeeKEf4821PMz-vJVFFiqVsc7B6sJd7LJWQHo4IymZo_Dv3doG4MMjqew8-3BFo_Jky3LuD079Sxd7EUD8zxzIgGJ94ahHhi53pxNj7u72mnuABgP9mJVSnsnVtHkcAiUFpqTop00epdV4q9lUKXAaaBL6UfAsDArPEGyWXVqbWHoGWPgIP7gfsx-GSqW2J5_i3LmwWr3Wd65iYN7covsh6Y-MPOlb6Ip3PJKj2krB0v-x4GdkO'
  },

  // Beers
  {
    id: 'kf-prem',
    name: 'Kingfisher Premium',
    size: '650ml',
    category: 'Beers',
    price: 270,
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLvloy0pKHSXlJF7B3VG9MMM-VRr-iJhoc4b-TBW93PGpq1qTDnh295gXNfKMQdQ5lEF59K8f-C7cIlKolbk9UWXthPkS-cR5k02ExBI9RX5ulZpCeAHpu7-AFzdCxP5mMes5d8b2dYSWN31pxntvB2ALjPCmurRz6JCAPU0Ad9dhR7dA1h--KoH5iVsUZ2U-OpP4TYl_2v9HkaioP63ViiEfzb0DGhd6DpHd6jK1eg54PN39Krf0bY3iNlQ'
  },
  {
    id: 'kf-strg',
    name: 'Kingfisher Strong',
    size: '650ml',
    category: 'Beers',
    price: 290,
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLNoPKlIh74WgVE6F8vxWhQa0afd0db3i0HlHu_eA_666xg-ju_8Bjnxhdv1BAHKJlN18NqfuSlzpxpBqbnCTdUY7w26o1THGm10bsOl8Zp_XkRxgLoHWILPqUkTfMj1FtIPlL0PCawqSJWVl2Vz4mpPbDr2-EIzENRhpeD-E8fyZszWlgYhgORiBR5HPYhIGK--zYBSibjOQ7eU48qyrAV5-X8XbyTG5VOvszhElswXRnccmzlDIsn1pTn'
  },
  {
    id: 'bud-mag',
    name: 'Budweiser Magnum',
    size: '650ml',
    category: 'Beers',
    price: 340,
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLuZbW7AfleRnVSNQu9r3KJ62mW9kV7gAJUbz1XSRfiJA5inpOftD4tNSX0znlzNSGOr3an-xz8w_0IxtfCkYD1VDBFqrUSwYR8b6oz3i2yvT5ojumRGvzqcLg-fStjhmPevxuum3ITP532X3BiOyeB1r1SnekWwsW3TlX3iws6IoqUOoqFX5qRsnSgFMqd9tc48HC-epNgVa_7R651X5iTKVTzJGb3K4mFRHwX73BGLhdKfuE6iUg7bLATn'
  },
  {
    id: 'tb-strg',
    name: 'Tuborg Strong',
    size: '650ml',
    category: 'Beers',
    price: 300,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbYMF5gdrkuz6RK9j1l4m0fXY0hbi4vlwYsrfMSdAJJGYL9bJjTSxEQ5RkhG-SaKslgdjcuTKtPN8hXTL1eclEM0pYIJsFu4nIZR55vyiULKPQiTZKyMimUE9NsszP44dhW44kVqAc59zu4GR7JZTM4RL8N1FaTFY83CEZsalRtci8yijDq0TlDkrdk0KYQpSXOOeVw011omni2LV2KaPbP0KBSphdat3LT3TBfMFNn7q6Dx_pGApkhTX9XbK-ycgBC07bL8ufjl5N'
  },
  {
    id: 'cb-650',
    name: 'Carlsberg',
    size: '650ml',
    category: 'Beers',
    price: 310,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBSEDuARaLf5IFFngWKzyY-iJLoQ8yFUUX87AWGQuAcH7CUaOz53vQMPSlXX1dvw4fsi8ed8_LB1kpH6p1rAb1KpuGGdx39uEtqGhJxpei3OfiMiU7z8MJkJaJgXsCcGVZYJBVtcvh4SMMA2CRmkMl1NDVM5fKzTfmlNYhjjCBgTEBu8beETs-3FlJruY_Sliw60m1bu3vq4rVfkGvsObSYxzdCcZhHd6nhnW8f0Rjd0CqWnceYosm66l0KSfJ_hEzdL2iHu9Vps3kt'
  },

  // Wine
  {
    id: 'sula-red',
    name: 'Sula Red Wine',
    size: '750ml',
    category: 'Wine',
    price: 1020,
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLt1ZoKFt4_JcfEFxvdRJ-YsFqmqGGnQf1T5FTuRrkm1n5vCNOxDNHzsxw3qKZAeo_PMextBg2ZRREK2h0qHDK5qBxxlXCB2qRpY8u5lt5Zyc96bbz4INHgjbiRg9ixosCTkQgDl9ZUUix8tC0VLx6j14LpawasdphgixH9zxj1hOTw4cIHYtRyNb47YNc1Q95KnKOT4JxAzYm0lIS5wVYSj5baCTqP_pWJC_ACfuR9gLj6VnBQ7QvAcPabb'
  },
  {
    id: 'sula-white',
    name: 'Sula White Wine',
    size: '750ml',
    category: 'Wine',
    price: 1020,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBLBYgOFOOhoflZZ7jeJx3B11X-roY6nsusW-F1Af3Rdug7gDV2SHsMqQm_i5ZLSo9d4qc7R6OysuVxgSazT5rcgM4LN-2m3KFwZle-XzJlrnjjXX03PV0X3J5VUv7VmkMg7uvvTKjehRAbJGiISYtbOh180YVjVFEHWz26II9hVGZ5eHW4HBP_dScS3OftgLhVBSoB_RVZtKIkGxJ2gZ64cu_X_BsgI3s_FY9KtvIRfneMw2TP2CuUnL6XWkJcQ04I1U1K8fza2xgG'
  },
  {
    id: 'frat-classic',
    name: 'Fratelli Classic',
    size: '750ml',
    category: 'Wine',
    price: 1120,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBOts0tn-HUEIVnVQUzZOQlIvBOX088VC0LbYFgxUQ24IYFl4C-qVrxcsby6teuo30MZz7Pmtn5KdV_U8d_3GIpNqCG9U9CnBIOvVbPc-6B9xBC9tynJR-kbjpKUTj0dzyLiRQT2ludBXBfqr6cEYgrsC7qBJPfjKvrzNOb1qCyHgq80Lal30LG7lxZVAD3g6otqr_YV36lGWdrJ0JOOwIGGtZCs3DA1lM53rzZbcY8t2rIIGegeZW3kSz_W3dK4mOMPOLvwTyNuE-H'
  },

  // Gin
  {
    id: 'blue-rib',
    name: 'Blue Riband Gin',
    size: '750ml',
    category: 'Gin',
    price: 1020,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWGf0VRYByHX05pfniArnjJzXL1f34swPUTUzJeFyN9pjucgxOhtohw09tNHNIx4yL4bScuHQV1E4Aer08-KbB0ZMjDMjl0L8e7bVIRf4gngVNhcZuRBOddvKbkcaV9DwwLBF4r-CPvCxaKLmSEka_Q_-I_dhDMmfpm0Y1CcMgW52Mn0UhNfbmFHJRgpCWepETwevWshSeS3BQjyNWN6HR-GXjEKKmDcCeRRgbvClPCVnrxx1AwsknVGvHCZo9uFM0CrRei_rPW1M7'
  },
  {
    id: 'bomb-saph',
    name: 'Bombay Sapphire',
    size: '750ml',
    category: 'Gin',
    price: 2720,
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLtACMPCfFFCf3hYKDVwCa3SQSnwAYrbCSUV9K7OvMW3ojqVQXS1BrwcFoK2Y2CZPsKJJ4yUTC23HpZBILXxXmEgUpFSdKf-KFqWJVV_qKn4A5iMGT_bUKi9RB7on-40IEzrQvNiYHad8KP106Mpc3kkQR6t9lyBRyxoZNyceOyqT-N96vdgrjQgg5p5gb44yNg86etOrKvh2Q1rMxcqaws-_12U3LC8RtN4BtD6fq7fffosupqgSyCGbxly'
  },
  {
    id: 'great-than',
    name: 'Greater Than Gin',
    size: '750ml',
    category: 'Gin',
    price: 1620,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGx98BgAE5IR-EuE2ItdUcu_LP6Wgf2ZqS6S-G4FchaokVbR53h_2yM8o2PD9pOH89kXDtESvwn3ZBp11cdFDfL_xvB_65qretqbYaET5dSd6zAsdLfYoHbyiZ5V-Qo2AxAIkbYydQhRCD2Ddk0m8TnQ47NwMhvN-0r2D-SxdbwYg8s3C1IeStE7M7igHb2GURQ0bSnHVdrq-BXdYTH9CFkLLtDEd8lBQU8VJHTw868rQRLBA0Pc9fB0sUIPvV7iYlQ61jJMabz5YF'
  }
];
