// 가족 공유(실시간 동기화)를 쓰려면 Supabase 정보를 넣으세요.
// 비워두면 각자 폰(브라우저)에만 저장돼요.
// anon key는 공개돼도 되는 키지만, 이 저장소가 public이면 아무나 일정을 수정할 수 있으니
// TRIP_CODE를 길고 추측하기 어렵게 정하세요.
window.APP_CONFIG = {
  SUPABASE_URL: '',
  SUPABASE_ANON_KEY: '',
  TRIP_CODE: 'osaka-2026-change-me',
};
