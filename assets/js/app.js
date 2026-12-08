/* VFFC Aerial Survey & RTR HERA Landing Page Interactive Logic */

(function () {
  "use strict";

  const I18N = {
    en: {
      util_brand: "VFFC — Vietnam France Financial & Construction Consulting",
      util_main_site: "Main Site (vffc.vn)",
      nav_solution: "Road Survey → NovaTDN",
      nav_payloads: "4-Bay Configurator",
      nav_gallery: "Videos & Photos",
      nav_specs: "Specifications",
      nav_contact: "Contact",
      cta_header: "Request Demo",

      hero_eyebrow: "AUTHORIZED RTR HERA RESELLER · VFFC INFRASTRUCTURE SURVEY",
      hero_title: "Multi-Payload Aerial Survey Directly Into NovaTDN 3D BIM.",
      hero_lead:
        "VFFC supplies the RTRobotics HERA multicopter and end-to-end road condition survey services in Vietnam—capturing synchronized LiDAR, 150MP photogrammetry, and EO/IR inspection data ready for Autodesk Civil 3D, Nova KS, and NovaTDN / Nova Road.",
      hero_cta_primary: "Schedule Road Survey Demo",
      hero_cta_secondary: "Watch Videos & Gallery",

      hero_hud_title: "HERA FLIGHT STREAM · AUTOPLAY PREVIEW",
      hero_hud_status: "LINK ACTIVE · 4 BAYS",
      clip_1_title: "HERA in Action — Multi-Payload Flight",
      clip_2_title: "HERA 10s Rapid Takeoff — Field Demo",
      btn_clip1: "Clip 01: Flight",
      btn_clip2: "Clip 02: Takeoff",
      btn_unmute: "Unmute",
      btn_mute: "Mute",
      btn_pause: "Pause",
      btn_play: "Play",

      m1_label: "Max Flight Time (No Payload)",
      m2_label: "Max Payload Capacity (13.6 kg)",
      m3_label: "Simultaneous Gimbaled Bays",
      m4_label: "Edge AI Compute · NDAA §889",

      sol_eyebrow: "FIRST SOLUTION · EXISTING ROAD CONDITION TO 3D BIM",
      sol_title: "From HERA Corridor Capture to NovaTDN (Nova Road) Design.",
      sol_desc:
        "Built for highway rehabilitation, provincial road upgrades, and greenfield alignment corridors across Vietnam. One HERA sortie captures survey-grade terrain and existing-condition assets for Harmony ADT's Civil 3D BIM suite.",
      step1_title: "Synchronized Corridor Capture",
      step1_text:
        "Deploy HERA from a single backpack in under 60 seconds. Fly RIEGL miniVUX LiDAR (100,000 pts/sec) alongside Phase One P3 150MP or Sony ILX-LR1 61MP and VianSight thermal/zoom in one sortie with RTK/PPK positioning.",
      step1_tag: "Output: Georeferenced Raw + RTK/PPK",
      step2_title: "Point Cloud, Ortho & TIN Terrain",
      step2_text:
        "Process corridor point clouds, high-res orthomosaics, and terrain breaklines into Autodesk Civil 3D (2017–2024+) and Nova KS triangulated digital terrain models (TIN/DTM) with natural profiles and cross-sections.",
      step2_tag: "Output: Civil 3D Surface / Nova KS TIN",
      step3_title: "3D Road BIM in NovaTDN / Nova Road",
      step3_text:
        "Design vertical red-line alignments, synchronized plan/profile/cross-sections, intersections, and soft-ground treatment inside NovaTDN / Nova Road, with automated cut/fill quantities and TCVN drawing export.",
      step3_tag: "Output: TCVN Drawings & Earthwork BOQ",
      step4_title: "Traffic, Drainage & ISO 19650 CDE",
      step4_text:
        "Extend into Nova SN (grading), Nova TN (drainage clash check), and Nova GT (QCVN 41/2019 signage BIM), then publish DWG, IFC, GIS, and Excel deliverables to Nova CDE for project-wide collaboration.",
      step4_tag: "Output: IFC / DWG / GIS in Nova CDE",

      nova_eyebrow: "HARMONY ADT ECOSYSTEM INTEGRATION",
      nova_title: "Direct Compatibility With Harmony ADT's Nova BIM Suite",
      nova_desc:
        "NovaTDN (evolved into Nova Road / NovaPro on Autodesk Civil 3D 2017–2024+) connects seamlessly with Nova KS survey modeling and Nova CDE common data environment.",
      nova_tab_video: "Nova Road BIM Video",
      nova_tab_road: "Nova Road / NovaTDN",
      nova_tab_ks: "Nova KS Survey",
      nova_tab_cde: "Nova CDE (ISO 19650)",
      mod_road_desc: "TCVN-compliant 3D road BIM on Civil 3D: synchronized plan/profile/XS, intersections, soft-ground treatment & earthwork BOQ.",
      mod_ks_desc: "Large-scale topographic mapping & triangulated DTM (TIN) with breaklines, contours & natural profiles feeding Nova Road.",
      mod_suite_desc: "Connected grading cut/fill (Excel), drainage clash detection, and QCVN 41/2019 signage BIM export.",
      mod_cde_desc: "Vietnam cloud or on-prem CDE supporting IFC, Revit, SketchUp, DWG & GIS geospatial review.",
      doc_title: "Official Reference Documentation & Partner Resources",
      doc_desc: "Verify original specs, brochures, and Harmony ADT BIM suite details directly.",
      footer_company: "VFFC — Vietnam France Financial & Construction Consulting Co., Ltd.",
      footer_sub: "drone.vffc.vn · Authorized Reseller of RTRobotics HERA & Road Survey BIM Partner",

      cfg_eyebrow: "INTERACTIVE 1-4-30 PAYLOAD PLANNER",
      cfg_title: "Configure 4 Simultaneous Bays for Your Mission.",
      cfg_desc:
        "Select a preset road survey kit or click any bay (FL, FR, BL, BR) and assign from 11 field-proven payloads up to 30 lbs (13.6 kg) total capacity.",
      preset_road: "Road Survey + LiDAR Kit",
      preset_bridge: "Bridge & Asset Inspection",
      preset_mapping: "High-Speed Corridor Mapping",
      preset_clear: "Clear All Bays",
      cfg_capacity_label: "Payload Loadout",
      cfg_endurance_label: "Est. Endurance",

      spec_eyebrow: "VERIFIED PLATFORM SPECIFICATIONS",
      spec_title: "Engineering Rigor From Airframe to I/O Interface.",
      spec_desc:
        "Complete HERA specifications sourced directly from RTRobotics engineering documentation, built for all-weather commercial and government deployments.",
      tab_physical: "Physical",
      tab_flight: "Flight Performance",
      tab_payload: "Payload & AI",
      tab_safety: "Safety & I/O",

      contact_eyebrow: "VFFC CLIENT RELATIONS · HERA & ROAD SURVEY",
      contact_title: "Deploy HERA & NovaTDN Workflow on Your Next Corridor.",
      contact_desc:
        "Speak with VFFC's engineering and consulting desk for HERA procurement, sensor integration, pilot training, or turnkey road condition survey services.",
      form_title: "Request Quote, Demo or Road Survey",
      form_sub: "Direct response within 1 business day (GMT+7)",
      lbl_name: "Full Name *",
      lbl_org: "Organization / Company",
      lbl_email: "Email *",
      lbl_phone: "Phone / Zalo",
      lbl_interest: "Primary Interest",
      lbl_notes: "Project Scope / Corridor Length / Notes",
      opt_reseller: "HERA Drone Purchase (Reseller Quote)",
      opt_road_survey: "Road Condition Survey → NovaTDN BIM Service",
      opt_demo: "Live Flight Demonstration (Vietnam)",
      opt_payload: "Custom Sensor / LiDAR Integration",
      btn_submit: "Send Inquiry to VFFC",
      form_success: "Thank you. Your inquiry was sent successfully. Our team will follow up within 1 business day.",
      form_error: "We couldn't send your inquiry. Please try again or email info@vffc.vn.",
    },
    vi: {
      util_brand: "VFFC — Công ty TNHH Tư vấn Tài chính & Xây dựng Việt Pháp",
      util_main_site: "Trang chủ (vffc.vn)",
      nav_solution: "Khảo sát Đường → NovaTDN",
      nav_payloads: "Cấu hình 4 Bay",
      nav_gallery: "Video & Hình ảnh",
      nav_specs: "Thông số kỹ thuật",
      nav_contact: "Liên hệ",
      cta_header: "Đặt lịch Demo",

      hero_eyebrow: "ĐỐI TÁC PHÂN PHỐI RTR HERA · GIẢI PHÁP KHẢO SÁT HẠ TẦNG VFFC",
      hero_title: "Khảo sát Hiện trạng Đa Cảm biến Kết nối Trực tiếp NovaTDN BIM 3D.",
      hero_lead:
        "VFFC phân phối dòng drone công nghiệp RTRobotics HERA và cung cấp dịch vụ khảo sát hiện trạng phục vụ thiết kế đường tại Việt Nam—thu thập đồng thời LiDAR, ảnh đo đạc 150MP và camera EO/IR sẵn sàng đưa vào Autodesk Civil 3D, Nova KS và NovaTDN / Nova Road.",
      hero_cta_primary: "Đăng ký Demo Khảo sát Đường",
      hero_cta_secondary: "Xem Video & Thư viện Ảnh",

      hero_hud_title: "LUỒNG BAY HERA · PHÁT TỰ ĐỘNG",
      hero_hud_status: "KẾT NỐI SẴN SÀNG · 4 BAY",
      clip_1_title: "HERA Thực chiến — Bay Đa Tải trọng",
      clip_2_title: "HERA Cất cánh Nhanh 10s — Trình diễn Thực địa",
      btn_clip1: "Clip 01: Bay thực tế",
      btn_clip2: "Clip 02: Cất cánh",
      btn_unmute: "Bật tiếng",
      btn_mute: "Tắt tiếng",
      btn_pause: "Tạm dừng",
      btn_play: "Phát",

      m1_label: "Thời gian bay tối đa (không tải)",
      m2_label: "Tải trọng tối đa (13.6 kg)",
      m3_label: "Ngàm Gimbal hoạt động đồng thời",
      m4_label: "AI xử lý biên · Chuẩn NDAA §889",

      sol_eyebrow: "GIẢI PHÁP TIÊN PHONG · HIỆN TRẠNG ĐƯỜNG ĐẾN BIM 3D",
      sol_title: "Từ Dữ liệu Bay HERA đến Thiết kế NovaTDN (Nova Road).",
      sol_desc:
        "Thiết kế chuyên biệt cho dự án nâng cấp, cải tạo quốc lộ, đường tỉnh và mở tuyến mới tại Việt Nam. Một lần bay HERA thu thập đầy đủ địa hình và hiện trạng đưa vào hệ sinh thái BIM của Harmony ADT.",
      step1_title: "Thu thập Đa Cảm biến Đồng thời",
      step1_text:
        "Triển khai HERA từ 1 ba lô trong dưới 60 giây. Mang đồng thời LiDAR RIEGL miniVUX (100.000 điểm/giây), máy ảnh Phase One P3 150MP hoặc Sony ILX-LR1 61MP và camera nhiệt/zoom VianSight cùng định vị RTK/PPK.",
      step1_tag: "Đầu ra: Dữ liệu thô chuẩn tọa độ RTK/PPK",
      step2_title: "Đám mây Điểm, Bình đồ Ảnh & TIN",
      step2_text:
        "Xử lý đám mây điểm tuyến đường, bình đồ ảnh trực giao và đường đứt gãy địa hình đưa vào Autodesk Civil 3D (2017–2024+) và mô hình địa hình số lưới tam giác Nova KS (trắc dọc, trắc ngang tự nhiên).",
      step2_tag: "Đầu ra: Bề mặt Civil 3D / TIN Nova KS",
      step3_title: "Thiết kế Đường 3D trên NovaTDN / Nova Road",
      step3_text:
        "Thiết kế đường đỏ trên bình đồ, đồng bộ trắc dọc – trắc ngang – bình đồ, nút giao, xử lý nền đất yếu, tính toán khối lượng đào đắp tự động và xuất hồ sơ theo TCVN trên NovaTDN / Nova Road.",
      step3_tag: "Đầu ra: Hồ sơ TCVN & Bảng khối lượng",
      step4_title: "Giao thông, Thoát nước & Nova CDE",
      step4_text:
        "Kết nối liên thông Nova SN (san nền), Nova TN (kiểm tra xung đột thoát nước), Nova GT (biển báo QCVN 41/2019) và phát hành DWG, IFC, GIS, Excel lên Nova CDE chuẩn ISO 19650.",
      step4_tag: "Đầu ra: IFC / DWG / GIS trên Nova CDE",

      nova_eyebrow: "TÍCH HỢP HỆ SINH THÁI HARMONY ADT",
      nova_title: "Tương thích Trực tiếp Bộ Phần mềm BIM Hạ tầng Nova",
      nova_desc:
        "NovaTDN (phát triển thành Nova Road / NovaPro trên nền Autodesk Civil 3D 2017–2024+) kết nối liền mạch với phần mềm khảo sát Nova KS và môi trường dữ liệu chung Nova CDE.",
      nova_tab_video: "Video Nova Road BIM",
      nova_tab_road: "Nova Road / NovaTDN",
      nova_tab_ks: "Khảo sát Nova KS",
      nova_tab_cde: "Nova CDE (ISO 19650)",
      mod_road_desc: "Thiết kế đường BIM 3D chuẩn TCVN trên Civil 3D: đồng bộ bình đồ/trắc dọc/trắc ngang, nút giao, đất yếu & khối lượng tự động.",
      mod_ks_desc: "Thành lập bản đồ địa hình tỷ lệ lớn & mô hình số lưới tam giác TIN với đường đứt gãy, đồng mức chuyển tiếp sang Nova Road.",
      mod_suite_desc: "Liên thông san nền đào đắp (Excel), kiểm tra xung đột thoát nước và xuất BIM biển báo theo QCVN 41/2019.",
      mod_cde_desc: "Môi trường dữ liệu chung Cloud Việt Nam hoặc On-prem hỗ trợ IFC, Revit, SketchUp, DWG & GIS.",
      doc_title: "Tài liệu Kỹ thuật Chính thức & Hệ sinh thái Đối tác",
      doc_desc: "Tra cứu trực tiếp thông số kỹ thuật gốc từ RTRobotics và bộ giải pháp Harmony ADT.",
      footer_company: "VFFC — Công ty TNHH Tư vấn Tài chính & Xây dựng Việt Pháp",
      footer_sub: "drone.vffc.vn · Đối tác phân phối RTRobotics HERA & Giải pháp Khảo sát Đường BIM",

      cfg_eyebrow: "CẤU HÌNH TƯƠNG TÁC 1-4-30",
      cfg_title: "Tùy biến 4 Ngàm Tải trọng Đồng thời Theo Nhiệm vụ.",
      cfg_desc:
        "Chọn cấu hình khảo sát đường mẫu hoặc bấm vào từng vị trí ngàm (FL, FR, BL, BR) để gắn từ 11 tải trọng thực chiến với tổng tải tối đa 30 lbs (13.6 kg).",
      preset_road: "Bộ Khảo sát Đường + LiDAR",
      preset_bridge: "Kiểm tra Cầu & Hạ tầng",
      preset_mapping: "Bay Lập Bản đồ Tuyến Nhanh",
      preset_clear: "Xóa tất cả ngàm",
      cfg_capacity_label: "Tổng tải trọng hiện tại",
      cfg_endurance_label: "Thời gian bay ước tính",

      spec_eyebrow: "THÔNG SỐ KỸ THUẬT CHÍNH THỨC",
      spec_title: "Chuẩn Mực Kỹ Thuật Từ Khung Carbon Đến Cổng Giao tiếp.",
      spec_desc:
        "Thông số HERA trích xuất trực tiếp từ tài liệu kỹ thuật RTRobotics, đáp ứng vận hành thương mại và cơ quan nhà nước trong mọi điều kiện thời tiết.",
      tab_physical: "Kích thước & Kết cấu",
      tab_flight: "Hiệu năng Bay",
      tab_payload: "Tải trọng & AI",
      tab_safety: "An toàn & Giao tiếp I/O",

      contact_eyebrow: "QUAN HỆ KHÁCH HÀNG VFFC · HERA & KHẢO SÁT ĐƯỜNG",
      contact_title: "Triển khai HERA & Quy trình NovaTDN Cho Dự án Của Quý vị.",
      contact_desc:
        "Liên hệ bộ phận kỹ thuật và tư vấn VFFC để nhận báo giá mua thiết bị HERA, tích hợp cảm biến, đào tạo phi công hoặc thuê dịch vụ khảo sát tuyến đường trọn gói.",
      form_title: "Yêu cầu Báo giá, Demo hoặc Khảo sát Tuyến",
      form_sub: "Phản hồi trong 1 ngày làm việc (GMT+7)",
      lbl_name: "Họ và tên *",
      lbl_org: "Đơn vị / Doanh nghiệp",
      lbl_email: "Email *",
      lbl_phone: "Điện thoại / Zalo",
      lbl_interest: "Nhu cầu quan tâm",
      lbl_notes: "Phạm vi dự án / Chiều dài tuyến / Ghi chú",
      opt_reseller: "Mua máy bay HERA (Báo giá phân phối)",
      opt_road_survey: "Dịch vụ Khảo sát Đường → BIM NovaTDN",
      opt_demo: "Đăng ký Bay Trình diễn Thực tế",
      opt_payload: "Tích hợp Cảm biến / LiDAR Chuyên dụng",
      btn_submit: "Gửi Yêu cầu Tới VFFC",
      form_success: "Cảm ơn quý vị. Yêu cầu đã được gửi thành công. Đội ngũ VFFC sẽ phản hồi trong vòng 1 ngày làm việc.",
      form_error: "Không thể gửi yêu cầu. Vui lòng thử lại hoặc gửi email tới info@vffc.vn.",
    },
  };

  const PAYLOADS = [
    {
      id: "riegl",
      name: "RIEGL miniVUX",
      cat: "LiDAR Scanner",
      lbs: 3.7,
      kg: 1.7,
      desc: "100,000 pts/sec survey-grade LiDAR for corridor 3D point clouds & terrain modeling.",
    },
    {
      id: "phaseone",
      name: "Phase One P3 150MP",
      cat: "Medium Format Camera",
      lbs: 5.7,
      kg: 2.6,
      desc: "150MP full system (3.2 lb body / 5.7 lb system) for survey-grade orthomosaics.",
    },
    {
      id: "viansight",
      name: "VianSight Dual EO/IR",
      cat: "Electro-Optical / Thermal",
      lbs: 1.8,
      kg: 0.8,
      desc: "Sony FCB-EV9500 30× optical zoom + FLIR Boson 640×512 thermal overlay.",
    },
    {
      id: "sony-lr1",
      name: "Sony ILX-LR1",
      cat: "Full-Frame Camera",
      lbs: 1.5,
      kg: 0.7,
      desc: "61MP full-frame lightweight mapping camera for corridor photogrammetry.",
    },
    {
      id: "m61",
      name: "M61 (Sony A7R4) Gremsy",
      cat: "High-Res Gimbal Camera",
      lbs: 1.9,
      kg: 0.9,
      desc: "61MP full-frame sensor on 3-axis Gremsy gimbal for bridge & road asset detail.",
    },
    {
      id: "velodyne",
      name: "Velodyne Lidar Puck",
      cat: "3D LiDAR",
      lbs: 1.9,
      kg: 0.9,
      desc: "360° 3D scanning for infrastructure inspection and volumetric earthwork checks.",
    },
    {
      id: "teledyne",
      name: "Teledyne EchoONE",
      cat: "Bathymetric LiDAR",
      lbs: 2.4,
      kg: 1.1,
      desc: "Topobathymetric LiDAR for river crossings, coastal roads & drainage basins.",
    },
    {
      id: "micasense",
      name: "MicaSense Altum-PT",
      cat: "Multispectral + Thermal",
      lbs: 0.9,
      kg: 0.4,
      desc: "6-band multispectral + thermal for roadside slope vegetation & runoff analysis.",
    },
    {
      id: "arrowing",
      name: "Arrowing A7R4 Multispectral",
      cat: "Multispectral Camera",
      lbs: 2.1,
      kg: 1.0,
      desc: "Modified A7R4 for high-resolution environmental & corridor land-cover mapping.",
    },
    {
      id: "corona",
      name: "Corona UV Camera",
      cat: "Utility Inspection",
      lbs: 1.0,
      kg: 0.5,
      desc: "Specialized UV imaging for roadside powerline & substation corona detection.",
    },
    {
      id: "utility",
      name: "200W LED / Loudspeaker",
      cat: "Mission Accessory",
      lbs: 1.0,
      kg: 0.5,
      desc: "32,000-lumen night worklight, loudspeaker, or SAR drop utility module.",
    },
  ];

  const PRESETS = {
    road: { FL: "riegl", FR: "phaseone", BL: "viansight", BR: "sony-lr1" },
    bridge: { FL: "velodyne", FR: "m61", BL: "viansight", BR: "corona" },
    mapping: { FL: "phaseone", FR: "sony-lr1", BL: "micasense", BR: null },
    clear: { FL: null, FR: null, BL: null, BR: null },
  };

  const GALLERY_ITEMS = [
    {
      id: "video-flight",
      type: "video",
      category: "video",
      src: "assets/videos/HERA_Booth%20Video.mp4",
      poster: "assets/images/hera/hera-hero-drone.webp",
    },
    {
      id: "video-takeoff",
      type: "video",
      category: "video",
      src: "assets/videos/hera-takeoff-10s.mp4",
      poster: "assets/images/hera/hera-drone-detroit-poster.webp",
    },
    {
      id: "video-nova-road",
      type: "video",
      category: "video",
      src: "assets/videos/nova-road-header.mp4",
      poster: "assets/images/nova/nova-road.webp",
    },
    {
      id: "hera-platform",
      type: "image",
      category: "flight",
      src: "assets/images/hera/hera-hero-drone.webp",
    },
    {
      id: "hera-studio",
      type: "image",
      category: "hardware",
      src: "assets/images/hera/hera-studio-black.webp",
    },
    {
      id: "hera-folded",
      type: "image",
      category: "hardware",
      src: "assets/images/hera/hera-foldable.webp",
    },
    {
      id: "hera-high-altitude",
      type: "image",
      category: "flight",
      src: "assets/images/hera/hera-flight-sky.webp",
    },
    {
      id: "bridge-inspection",
      type: "image",
      category: "infra",
      src: "assets/images/hera/hera-bridge-inspection.webp",
    },
    {
      id: "corridor-lidar",
      type: "image",
      category: "infra",
      src: "assets/images/hera/hera-powerline-flight.webp",
    },
    {
      id: "field-operator",
      type: "image",
      category: "infra",
      src: "assets/images/hera/hera-powerline-operator.webp",
    },
    {
      id: "coastal-operations",
      type: "image",
      category: "flight",
      src: "assets/images/hera/hera-coastal-ops.webp",
    },
    {
      id: "field-launch",
      type: "image",
      category: "flight",
      src: "assets/images/hera/hera-field-michigan.webp",
    },
    {
      id: "official-demo",
      type: "image",
      category: "flight",
      src: "assets/images/hera/hera-branded-demo.webp",
    },
    {
      id: "urban-flight-test",
      type: "image",
      category: "flight",
      src: "assets/images/hera/hera-flight-1.webp",
    },
    {
      id: "thermal-output",
      type: "image",
      category: "hardware",
      src: "assets/images/hera/hera-vest-drop.webp",
    },
    {
      id: "aerial-survey-output",
      type: "image",
      category: "hardware",
      src: "assets/images/hera/hera-ocean-rescue.webp",
    },
    {
      id: "mountain-lidar",
      type: "image",
      category: "infra",
      src: "assets/images/hera/hera-vest-mountains.webp",
    },
    {
      id: "slope-analysis",
      type: "image",
      category: "infra",
      src: "assets/images/hera/hera-vest-bridge.webp",
    },
    {
      id: "zoom-target-lock",
      type: "image",
      category: "flight",
      src: "assets/images/hera/hera-beach-ready.webp",
    },
    {
      id: "low-light-operations",
      type: "image",
      category: "flight",
      src: "assets/images/hera/hera-river-flight.webp",
    },
  ];

  const SPECS_DATA = {
    physical: [
      ["Dimensions (Unfolded)", '39" × 43" × 24" (100 × 110 × 62 cm)'],
      ["Dimensions (Folded)", '22.5" × 14" × 9.5" (57 × 36 × 24 cm) — backpack-portable'],
      ["Empty Weight", "34 lbs (15.5 kg)"],
      ["Max Takeoff Weight (MTOW)", "67 lbs (30.5 kg) with up to 30.8 lbs payload"],
      ["Frame Material", "Carbon Fiber Composite"],
      ["Landing Gear", "Concealed — hidden in flight & storage"],
      ["Deployment Time", "< 60 seconds (tool-free)"],
      ["Water Resistance", "IP54 all-weather"],
    ],
    flight: [
      ["Flight Time (No Payload)", "56 minutes"],
      ["Flight Time (6 lbs / 2.7 kg payload)", "40 minutes"],
      ["Control Range", "9.3 miles (15 km)"],
      ["Max Speed", "45 mph (72 km/h)"],
      ["Wind Tolerance", "31 mph (14 m/s), Beaufort Force 6"],
      ["Operating Ceiling", "16,400 ft (5,000 m)"],
      ["Operating Temperature", "-20°C to 50°C"],
      ["Smart Battery", "44.4V, 35,000 mAh"],
    ],
    payload: [
      ["Max Payload Capacity", "30 lbs (13.6 kg)"],
      ["Payload Bays", "4× gimbaled, simultaneous (FL, FR, BL, BR)"],
      ["FOV Coverage", "360° per bay"],
      ["Stabilization & Swap", "3-axis gimbal · Tool-free field hot-swap"],
      ["AI Compute", "Up to 105 TOPS onboard edge processing"],
      ["Flight Controller & GPU", "Cube Orange + Nvidia Xavier NX (Jetson SOM)"],
      ["Object Detection & Tracking", "Real-time multi-target lock-on with auto-center zoom"],
      ["Data Security", "Zero cloud dependency · Zero data exposure"],
    ],
    safety: [
      ["Obstacle Avoidance", "360° (day, night, smoke, rain, dust)"],
      ["GNSS Positioning", "RTK and PPK ready"],
      ["Redundancy & Failsafe", "Dual IMU, Dual GPS, Automatic Return-to-Home"],
      ["NDAA Compliance", "Section 889 fully compliant · Blue sUAS Ready"],
      ["Power Outputs (I/O)", "12V-10A, 5V-3A, 3.3V-1A"],
      ["Data Buses", "Ethernet 100M, USB, UART, CAN"],
      ["Control Interfaces", "S-Bus, PWM"],
      ["Video Streaming", "HDMI Encoding Module for IP video over Ethernet"],
    ],
  };

  const SPECS_DATA_VI = {
    physical: [
      ["Kích thước (Mở rộng)", '39" × 43" × 24" (100 × 110 × 62 cm)'],
      ["Kích thước (Xếp gọn)", '22.5" × 14" × 9.5" (57 × 36 × 24 cm) — vừa ba lô'],
      ["Trọng lượng rỗng", "34 lbs (15.5 kg)"],
      ["Trọng lượng cất cánh tối đa", "67 lbs (30.5 kg) với tải trọng tới 30.8 lbs"],
      ["Vật liệu khung", "Composite sợi carbon"],
      ["Càng hạ cánh", "Thu gọn ẩn khi bay và khi bảo quản"],
      ["Thời gian triển khai", "< 60 giây (không cần dụng cụ)"],
      ["Kháng nước & bụi", "IP54 vận hành mọi thời tiết"],
    ],
    flight: [
      ["Thời gian bay (Không tải)", "56 phút"],
      ["Thời gian bay (Tải 2.7 kg / 6 lbs)", "40 phút"],
      ["Tầm điều khiển", "9.3 dặm (15 km)"],
      ["Tốc độ tối đa", "45 mph (72 km/h)"],
      ["Kháng gió", "31 mph (14 m/s), cấp gió Beaufort 6"],
      ["Trần bay hoạt động", "16,400 ft (5,000 m)"],
      ["Nhiệt độ hoạt động", "-20°C đến 50°C"],
      ["Pin thông minh", "44.4V, 35,000 mAh"],
    ],
    payload: [
      ["Tải trọng tối đa", "30 lbs (13.6 kg)"],
      ["Số ngàm tải trọng", "4× gimbal hoạt động đồng thời (FL, FR, BL, BR)"],
      ["Góc quét bao phủ", "360° mỗi ngàm"],
      ["Chống rung & Tháo lắp", "Gimbal 3 trục · Thay nóng không cần dụng cụ"],
      ["Năng lực AI biên", "Lên tới 105 TOPS xử lý trực tiếp trên máy bay"],
      ["Bộ điều khiển & GPU", "Cube Orange + Nvidia Xavier NX (Jetson SOM)"],
      ["Nhận diện & Bám mục tiêu", "Phát hiện đa mục tiêu thời gian thực & tự động zoom"],
      ["Bảo mật dữ liệu", "Không phụ thuộc đám mây · Không lộ dữ liệu"],
    ],
    safety: [
      ["Tránh vật cản", "360° (ngày, đêm, khói, mưa, bụi)"],
      ["Định vị GNSS", "Hỗ trợ sẵn RTK và PPK"],
      ["Dự phòng & An toàn", "Dual IMU, Dual GPS, tự động quay về điểm cất cánh"],
      ["Tuân thủ NDAA", "Đạt chuẩn NDAA Mục 889 · Blue sUAS Ready"],
      ["Cổng nguồn (I/O)", "12V-10A, 5V-3A, 3.3V-1A"],
      ["Cổng dữ liệu", "Ethernet 100M, USB, UART, CAN"],
      ["Giao tiếp điều khiển", "S-Bus, PWM"],
      ["Truyền hình ảnh", "Module mã hóa HDMI truyền IP Video qua Ethernet"],
    ],
  };

  let currentLang = "en";
  let currentSpecTab = "physical";
  let selectedBay = "FL";
  let bayState = Object.assign({}, PRESETS.road);
  let activePreset = "road";
  let activeGalleryFilter = "all";
  let visibleGalleryIndices = [];
  let lightboxPos = 0;

  // Helpers
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  // Language switcher
  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    const galleryDict = window.VFFC_GALLERY_I18N[lang] || window.VFFC_GALLERY_I18N.en;
    const dict = Object.assign({}, I18N[lang], galleryDict);
    $$("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    $$(".lang-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === lang);
    });
    renderSpecs(currentSpecTab);
    renderGallery();
    if (lightbox && lightbox.classList.contains("is-open")) {
      renderLightboxContent();
    }
    updateHeroVideoButtons();
  }

  // Hero video controls
  const heroVideo = $("#heroVideo");
  const heroClipCaption = $("#heroClipCaption");
  const heroMuteBtn = $("#heroMuteBtn");
  const heroPlayBtn = $("#heroPlayBtn");
  let currentHeroClip = 1;

  function updateHeroVideoButtons() {
    if (!heroMuteBtn || !heroPlayBtn || !heroVideo) return;
    const dict = I18N[currentLang];
    heroMuteBtn.textContent = heroVideo.muted ? dict.btn_unmute : dict.btn_mute;
    heroPlayBtn.textContent = heroVideo.paused ? dict.btn_play : dict.btn_pause;
    if (heroClipCaption) {
      heroClipCaption.textContent =
        currentHeroClip === 1 ? dict.clip_1_title : dict.clip_2_title;
    }
  }

  function switchHeroClip(clipNum) {
    currentHeroClip = clipNum;
    if (!heroVideo) return;
    const src =
      clipNum === 1
        ? "assets/videos/HERA_Booth%20Video.mp4"
        : "assets/videos/hera-takeoff-10s.mp4";
    const poster =
      clipNum === 1
        ? "assets/images/hera/hera-hero-drone.webp"
        : "assets/images/hera/hera-drone-detroit-poster.webp";
    heroVideo.src = src;
    heroVideo.poster = poster;
    heroVideo.play().catch(() => {});
    $$("[data-hero-clip]").forEach((b) =>
      b.classList.toggle("is-active", Number(b.dataset.heroClip) === clipNum)
    );
    updateHeroVideoButtons();
  }

  // NovaTDN Media Switcher
  const novaStage = $("#novaMediaStage");
  function renderNovaMedia(tab) {
    $$(".nova-media-tab").forEach((t) =>
      t.classList.toggle("is-active", t.dataset.novaTab === tab)
    );
    if (!novaStage) return;
    if (tab === "video") {
      novaStage.innerHTML = `
        <video controls preload="metadata" playsinline poster="assets/images/nova/nova-road.webp">
          <source src="assets/videos/nova-road-header.mp4" type="video/mp4">
        </video>
        <div class="nova-formats">
          <span class="format-chip">Civil 3D 2017–2024+</span>
          <span class="format-chip">TCVN Standards</span>
          <span class="format-chip">Sync Plan / Profile / XS</span>
          <span class="format-chip">Auto Earthwork BOQ</span>
        </div>`;
    } else if (tab === "road") {
      novaStage.innerHTML = `
        <img src="assets/images/nova/nova-road.webp" alt="Nova Road / NovaTDN 3D BIM Road Design">
        <div class="nova-formats">
          <span class="format-chip">NovaPro / NovaTDN</span>
          <span class="format-chip">Vertical Red-Line Design</span>
          <span class="format-chip">Soft-Ground & Intersections</span>
        </div>`;
    } else if (tab === "ks") {
      novaStage.innerHTML = `
        <img src="assets/images/nova/nova-ks.png" alt="Nova KS Topographic Survey & TIN Modeling">
        <div class="nova-formats">
          <span class="format-chip">TIN / DTM Surfaces</span>
          <span class="format-chip">Breaklines & Contours</span>
          <span class="format-chip">Direct → Nova Road / SN</span>
        </div>`;
    } else {
      novaStage.innerHTML = `
        <img src="assets/images/nova/nova-cde.png" alt="Nova CDE ISO 19650 Common Data Environment">
        <div class="nova-formats">
          <span class="format-chip">ISO 19650</span>
          <span class="format-chip">IFC · Revit · DWG · GIS</span>
          <span class="format-chip">Cloud / On-Premises VN</span>
        </div>`;
    }
  }

  // 4-Bay Payload Configurator
  function getPayloadById(id) {
    return PAYLOADS.find((p) => p.id === id) || null;
  }

  function renderConfigurator() {
    const bays = ["FL", "FR", "BL", "BR"];
    let totalLbs = 0;
    let totalKg = 0;
    let count = 0;

    bays.forEach((bay) => {
      const slot = $(`[data-bay="${bay}"]`);
      const p = getPayloadById(bayState[bay]);
      if (p) {
        totalLbs += p.lbs;
        totalKg += p.kg;
        count++;
      }
      if (slot) {
        slot.classList.toggle("is-selected", selectedBay === bay);
        $(".bay-slot__payload", slot).textContent = p ? p.name : "Empty Bay";
        $(".bay-slot__weight", slot).textContent = p
          ? `${p.lbs.toFixed(1)} lbs (${p.kg.toFixed(1)} kg)`
          : "Click to assign";
      }
      const svgText = $(`#svgBay${bay}`);
      if (svgText) {
        svgText.textContent = p ? p.name.split(" ")[0].toUpperCase() : "EMPTY";
      }
      const svgRect = $(`#svgRect${bay}`);
      if (svgRect) {
        svgRect.setAttribute("fill", p ? "#E0B054" : "#1A3B5F");
      }
    });

    const pct = Math.min(100, (totalLbs / 30) * 100);
    const over = totalLbs > 30;
    const estMin = Math.max(18, Math.round(56 - totalLbs * 0.95));

    const loadEl = $("#capacityValue");
    const barEl = $("#capacityFill");
    const endEl = $("#enduranceValue");
    if (loadEl) {
      loadEl.textContent = `${totalLbs.toFixed(1)} / 30.0 lbs (${totalKg.toFixed(1)} kg) · ${count}/4 Bays`;
      loadEl.style.color = over ? "#9B2C2C" : "#13304F";
    }
    if (barEl) {
      barEl.style.width = `${pct}%`;
      barEl.classList.toggle("is-warning", over);
    }
    if (endEl) {
      endEl.textContent = count === 0 ? "56 min" : `~${estMin} min`;
    }

    // Preset highlight
    $$(".preset-btn").forEach((b) =>
      b.classList.toggle("is-active", b.dataset.preset === activePreset)
    );

    // Payload catalog
    const catalogEl = $("#payloadCatalog");
    if (catalogEl) {
      const assignedIds = new Set(Object.values(bayState).filter(Boolean));
      const activeBayPayload = bayState[selectedBay];
      catalogEl.innerHTML = PAYLOADS.map((p) => {
        const isCurrentBay = activeBayPayload === p.id;
        const isElsewhere = !isCurrentBay && assignedIds.has(p.id);
        return `
          <button type="button" class="payload-item ${isCurrentBay ? "is-assigned" : ""}" data-payload-id="${p.id}">
            <div class="payload-item__top">
              <span class="payload-item__name">${p.name}</span>
              <span class="payload-item__wt">${p.lbs} lbs (${p.kg} kg)</span>
            </div>
            <span class="payload-item__cat">${p.cat}${isCurrentBay ? ` · IN ${selectedBay}` : isElsewhere ? " · ON AIRFRAME" : ""}</span>
            <p class="payload-item__desc">${p.desc}</p>
          </button>
        `;
      }).join("");
    }
  }

  // Gallery Rendering & Lightbox
  function getGalleryCopy(item) {
    const englishItems = window.VFFC_GALLERY_I18N.en.items;
    const localizedItems =
      (window.VFFC_GALLERY_I18N[currentLang] || {}).items || englishItems;
    return localizedItems[item.id] || englishItems[item.id];
  }

  function renderGallery() {
    const videoGrid = $("#videoShowcaseGrid");
    const photoGrid = $("#photoGalleryGrid");
    if (!videoGrid || !photoGrid) return;

    visibleGalleryIndices = [];
    const videoCards = [];
    const photoCards = [];

    GALLERY_ITEMS.forEach((item, idx) => {
      const copy = getGalleryCopy(item);
      const match =
        activeGalleryFilter === "all" || item.category === activeGalleryFilter;
      if (!match) return;
      visibleGalleryIndices.push(idx);

      if (item.type === "video") {
        videoCards.push(`
          <article class="media-card">
            <div class="media-card__thumb" data-open-lightbox="${idx}">
              <img src="${item.poster}" alt="${copy.title}" loading="lazy">
              <span class="media-card__badge">${copy.tag}</span>
              <span class="media-card__play" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>
              </span>
            </div>
            <div class="media-card__body">
              <div class="media-card__cat">${copy.tag}</div>
              <h3 class="media-card__title">${copy.title}</h3>
              <p class="media-card__desc">${copy.desc}</p>
            </div>
          </article>
        `);
      } else {
        photoCards.push(`
          <article class="media-card">
            <div class="media-card__thumb" data-open-lightbox="${idx}">
              <img src="${item.src}" alt="${copy.title}" loading="lazy">
              <span class="media-card__badge">${copy.tag}</span>
            </div>
            <div class="media-card__body">
              <div class="media-card__cat">${copy.tag}</div>
              <h3 class="media-card__title">${copy.title}</h3>
              <p class="media-card__desc">${copy.desc}</p>
            </div>
          </article>
        `);
      }
    });

    videoGrid.innerHTML = videoCards.join("");
    videoGrid.classList.toggle("is-hidden", videoCards.length === 0);
    photoGrid.innerHTML = photoCards.join("");
    photoGrid.classList.toggle("is-hidden", photoCards.length === 0);

    $$(".filter-btn").forEach((b) =>
      b.classList.toggle("is-active", b.dataset.filter === activeGalleryFilter)
    );
  }

  const lightbox = $("#lightbox");
  const lightboxTitle = $("#lightboxTitle");
  const lightboxStage = $("#lightboxStage");
  const lightboxDesc = $("#lightboxDesc");

  function openLightbox(galleryIdx) {
    const pos = visibleGalleryIndices.indexOf(galleryIdx);
    lightboxPos = pos >= 0 ? pos : 0;
    renderLightboxContent();
    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightboxStage.innerHTML = "";
    document.body.style.overflow = "";
  }

  function renderLightboxContent() {
    const idx = visibleGalleryIndices[lightboxPos];
    const item = GALLERY_ITEMS[idx];
    if (!item) return;
    const copy = getGalleryCopy(item);
    lightboxTitle.textContent = `${copy.tag} — ${copy.title}`;
    lightboxDesc.textContent = copy.desc;
    if (item.type === "video") {
      lightboxStage.innerHTML = `
        <video controls autoplay playsinline poster="${item.poster}">
          <source src="${item.src}" type="video/mp4">
        </video>`;
    } else {
      lightboxStage.innerHTML = `      <img src="${item.src}" alt="${copy.title}">`;
    }
  }

  function stepLightbox(delta) {
    if (!visibleGalleryIndices.length) return;
    lightboxPos =
      (lightboxPos + delta + visibleGalleryIndices.length) %
      visibleGalleryIndices.length;
    renderLightboxContent();
  }

  // Specs Tabs
  function renderSpecs(tab) {
    currentSpecTab = tab;
    $$(".spec-tab-btn").forEach((b) =>
      b.classList.toggle("is-active", b.dataset.specTab === tab)
    );
    const grid = $("#specTableGrid");
    if (!grid) return;
    const dataset = currentLang === "vi" ? SPECS_DATA_VI : SPECS_DATA;
    const rows = dataset[tab] || dataset.physical;
    grid.innerHTML = rows
      .map(
        ([k, v]) => `
        <div class="spec-row">
          <span class="spec-row__key">${k}</span>
          <span class="spec-row__val">${v}</span>
        </div>`
      )
      .join("");
  }

  // Event bindings
  document.addEventListener("DOMContentLoaded", () => {
    applyLanguage("en");
    renderNovaMedia("video");
    renderConfigurator();
    renderSpecs("physical");
    updateHeroVideoButtons();

    // Language buttons
    $$(".lang-btn").forEach((btn) =>
      btn.addEventListener("click", () => applyLanguage(btn.dataset.lang))
    );

    // Mobile nav toggle
    const mobileBtn = $("#mobileMenuBtn");
    const mobileDrawer = $("#mobileDrawer");
    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener("click", () => {
        mobileDrawer.classList.toggle("is-open");
      });
      $$("a", mobileDrawer).forEach((link) =>
        link.addEventListener("click", () =>
          mobileDrawer.classList.remove("is-open")
        )
      );
    }

    // Hero video controls
    $$("[data-hero-clip]").forEach((btn) =>
      btn.addEventListener("click", () =>
        switchHeroClip(Number(btn.dataset.heroClip))
      )
    );
    if (heroMuteBtn && heroVideo) {
      heroMuteBtn.addEventListener("click", () => {
        heroVideo.muted = !heroVideo.muted;
        updateHeroVideoButtons();
      });
    }
    if (heroPlayBtn && heroVideo) {
      heroPlayBtn.addEventListener("click", () => {
        if (heroVideo.paused) heroVideo.play().catch(() => {});
        else heroVideo.pause();
        updateHeroVideoButtons();
      });
    }

    // Nova media tabs
    $$(".nova-media-tab").forEach((btn) =>
      btn.addEventListener("click", () => renderNovaMedia(btn.dataset.novaTab))
    );

    // Configurator bay selection
    $$("[data-bay]").forEach((slot) =>
      slot.addEventListener("click", () => {
        selectedBay = slot.dataset.bay;
        renderConfigurator();
      })
    );

    // Preset buttons
    $$(".preset-btn").forEach((btn) =>
      btn.addEventListener("click", () => {
        activePreset = btn.dataset.preset;
        bayState = Object.assign({}, PRESETS[activePreset]);
        renderConfigurator();
      })
    );

    // Payload item click
    const catalogEl = $("#payloadCatalog");
    if (catalogEl) {
      catalogEl.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-payload-id]");
        if (!btn) return;
        const pid = btn.dataset.payloadId;
        activePreset = "";
        bayState[selectedBay] = bayState[selectedBay] === pid ? null : pid;
        renderConfigurator();
      });
    }

    // Gallery filter buttons
    $$(".filter-btn").forEach((btn) =>
      btn.addEventListener("click", () => {
        activeGalleryFilter = btn.dataset.filter;
        renderGallery();
      })
    );

    // Gallery card lightbox triggers
    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-open-lightbox]");
      if (trigger) {
        openLightbox(Number(trigger.dataset.openLightbox));
      }
    });

    $("#lightboxClose")?.addEventListener("click", closeLightbox);
    $("#lightboxPrev")?.addEventListener("click", () => stepLightbox(-1));
    $("#lightboxNext")?.addEventListener("click", () => stepLightbox(1));
    lightbox?.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (!lightbox?.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    });

    // Spec tabs
    $$(".spec-tab-btn").forEach((btn) =>
      btn.addEventListener("click", () => renderSpecs(btn.dataset.specTab))
    );

    // Contact form
    const form = $("#inquiryForm");
    const statusBox = $("#formStatus");
    if (form) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const data = new FormData(form);
        const name = (data.get("name") || "").toString().trim();
        const org = (data.get("organization") || "").toString().trim();
        const interest = (data.get("interest") || "").toString().trim();

        const baysSummary = Object.entries(bayState)
          .map(([b, pid]) => `${b}: ${pid ? getPayloadById(pid)?.name : "Empty"}`)
          .join(", ");
        data.set("_subject", `[drone.vffc.vn] ${interest} — ${org || name}`);
        data.set("configured_loadout", baysSummary);

        const submitButton = $('button[type="submit"]', form);
        if (submitButton) submitButton.disabled = true;
        if (statusBox) statusBox.classList.remove("is-visible");

        try {
          const response = await fetch(form.action, {
            method: form.method,
            body: data,
            headers: { Accept: "application/json" },
          });
          if (!response.ok) {
            throw new Error(`Formspree returned HTTP ${response.status}`);
          }
          if (statusBox) {
            statusBox.textContent = I18N[currentLang].form_success;
            statusBox.classList.add("is-visible");
          }
          form.reset();
        } catch (error) {
          console.error("Formspree submission failed.", error);
          if (statusBox) {
            statusBox.textContent = I18N[currentLang].form_error;
            statusBox.classList.add("is-visible");
          }
        } finally {
          if (submitButton) submitButton.disabled = false;
        }
      });
    }
  });
})();
