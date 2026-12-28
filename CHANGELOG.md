# Changelog

## [1.68.1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.68.0...v1.68.1) (2026-12-28)


### Bug Fixes

* **recap:** 이용률 집계에서 추정 인원 빼기 ([#497](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/497)) ([5689478](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/56894788c5510c80502b5ede2670fe51232d59cb))

## [1.68.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.67.2...v1.68.0) (2026-12-28)


### Features

* **recap:** 비공개 B2 버킷에서 영상 전송 ([#474](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/474)) ([b139cf0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/b139cf0b7a6ab503119868d3373f80e8cd941fcd))
* **recap:** 이용률 집계를 편지 쓴 사람 기준으로 바꾸고 추정 인원 추가 ([#493](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/493)) ([3acf29c](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/3acf29cec1641e4cd672807261ea7c4badb3a673))
* **recap:** 이용률 합계를 보는 집계 주소 추가 ([#491](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/491)) ([4360d77](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/4360d77e0f2cc17d0ad651e4995fa9ad6ff71c80))
* **recap:** 회고 방 원본 최신본 옮기기 (초대장 미리보기 · 눈송이 1회권 · 알림 수정) ([#471](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/471)) ([ce8ad32](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ce8ad32776bb36834c9ff9f589f4ee2b43c2b0d6))


### Bug Fixes

* add one-shot FlywayMigrationStrategy to realign V22/V23 checksums ([8b9cb23](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/8b9cb23d942af6fa2bb2a008955b69fb47bf0f0d))
* add one-shot FlywayMigrationStrategy to realign V22/V23 checksums ([85e73fe](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/85e73fef96afabd01027bd4b25d559597b86324c))
* add one-shot FlywayMigrationStrategy to realign V22/V23 checksums ([df60a0d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/df60a0d22ef42f9ee516eb54c06daaf3aaa5ddc0))
* advance todo category migration version ([d89df5e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/d89df5edee9626d26e700c5d6fcdef42ac90bdba))
* align production Flyway migrations with develop ([995da7d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/995da7d634d974eee7e468042f67d8fbb589ee34))
* build backend jar before Lambda image ([656ab91](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/656ab9196c628ad9e97aafac9dc85ff8b2e68ee6))
* **ci:** 개발 이미지가 없어도 운영 배포를 계속하고 개발 DB 설정을 먼저 복원 ([#483](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/483)) ([094b378](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/094b378a270c8dbe69e94eccf3b374db490cd97f))
* deserialize todo category requests ([6f831c9](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/6f831c9b8a49f977bf0678e85d1a8c070aa84f0a))
* honor HTTPS proxy headers for OAuth ([2e1afc3](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/2e1afc3ed75387402d495c60f498669365777363))
* make todo category migration repeatable ([42c7fc8](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/42c7fc887db6af75088d82eacf1f73f8cb672958))
* normalize legacy todo categories ([575b97b](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/575b97b975b9017236a3383fc8b3374d56b3ec22))
* persist OAuth state across Lambda instances ([72b63c1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/72b63c1ef5cbe4ae3b9d2d01d9e23f8d25f17115))
* persist todo categories and calendar counts ([5d1892d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/5d1892dcf1c94e9db6ad92f362cf66a449d3a047))
* preserve category for routine todos ([add7681](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/add768189139df23eb4c0e64e00bac38dc94d1b7))
* **recap:** hide personal machine name in video server down message ([3eb3e53](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/3eb3e531debcc4db5a56cf471a28ba0f7a7251c9))
* **recap:** retry dropped video parts and fall back to the video server when B2 fails ([#487](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/487)) ([2ab34e1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/2ab34e1fb2f970c7609ba2538cf42afc07028fbe))
* **recap:** wait for the recap process on cold start instead of killing it ([#488](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/488)) ([b5c8a91](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/b5c8a91b3ef95830cc2829ea339048db116fcabe))
* **recap:** 쉬었다 깨어난 뒤 첫 POST가 503이 되지 않게 연결을 다시 쓰지 않기 ([#485](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/485)) ([8cc7f6f](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/8cc7f6f6b18f5f6c62eb008aa207b8c223b217d9))
* **recap:** 영상 서버 연결 단계 실패는 한 번 더 보내기 ([#479](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/479)) ([169fc1f](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/169fc1febb5bcdee8100614d0765c5680fb781a9))
* **recap:** 저장소 DB 왕복 줄이기 (방 한 번에 읽기 · 비교 후 교체 · 만료 갱신 줄이기) ([#475](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/475)) ([8060b5f](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/8060b5fdeb29bfbd9a8ad5cd612f0c524f9cf6d1))
* remove one-shot Flyway repair after production recovery ([0ce3a6a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/0ce3a6ad93c4e112aa3a916dc7e5db0e9734ff18))
* remove one-shot Flyway repair after production recovery ([31838ee](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/31838eeacb8d2c469938871268b8dd910592b22b))
* remove one-shot Flyway repair after production recovery ([8fee30b](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/8fee30be77f1cef763ff888a33b96520fd5b060b))
* **todo:** close remaining silent-failure paths in routine scope edits ([a8a0b57](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a8a0b5788f558afac68c1c1633a2d9b72d113e77))
* **todo:** close the gaps the third review round found ([f5756c2](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/f5756c2782e7745226d0f002d05334f06923ccd4))
* **todo:** correct routine scope semantics and stop data loss on routine edits ([8b97b32](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/8b97b32794f4725ff4a4ae00a764b30fb4b91338))
* **todo:** require an explicit scope on every routine-carrying update ([f649a92](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/f649a92fe8af294317b49f7e3c1df7398170cce3))
* **todo:** 반복 투두 '해당 날짜 이후' 범위 정합성 및 데이터 손실 차단 ([94656eb](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/94656eb1644303cca553a18b1546ebdf6383f636))
* 리캡 보안 수정 — OAuth 쿠키 서명, 디스코드 웹훅 환경변수화, 영상 제한용 IP ([790ed5e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/790ed5ee5872a47a26c139b28874d4a2ba9772f8))
* 리캡 보안 수정 — OAuth 쿠키 서명, 디스코드 웹훅 환경변수화, 영상 제한용 IP ([c36b6a4](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c36b6a46fbae9c51406004e895ea22d247368dca))
* 리캡 영상 서버 연결 실패 문구에서 개인 PC 이름 빼기 ([9470b91](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/9470b91acdd81ffc3d5871a68a8f6d12bff37b72))


### Performance Improvements

* add home bootstrap endpoint ([b380977](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/b38097701bf98f13b1e77f7f021f74b9dfcf3a04))
* reduce Lambda cold start initialization ([2bbc72f](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/2bbc72f8861a6c934df0aaee86772ca7da869ea3))
* warm database on readiness checks ([4402d21](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/4402d21cb94c4871b5bb5f8a91abca7dc3ac784b))

## [1.67.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.66.3...v1.67.0) (2026-05-03)


### Features

* add AI orchestration setup (CLAUDE.md, .ai/, .cursor/) ([76058c5](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/76058c599beb9d793b769f07ca8c99de3ce33e50))


### Bug Fixes

* add flyway repair-on-migrate to fix V22/V23 checksum mismatch ([7dc3af0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/7dc3af05dd6c702d1464eb1b27be070f264f87fa))

## [1.66.3](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.66.2...v1.66.3) (2026-03-05)


### Bug Fixes

* 만료시간 버그 해결 ([8d6d6e5](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/8d6d6e54b2c441e4936d7e40b4cb6781635957c4))
* 만료시간 버그 해결 ([3f84838](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/3f8483870035a4925973540abc0754976ecd005f))

## [1.66.2](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.66.1...v1.66.2) (2026-03-02)


### Bug Fixes

* 허용하지 않았던 image 삭제 ([a13e406](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a13e4063dae6942f399f2a581a34bf889c04c496))
* 허용하지 않았던 image 삭제 ([2d617cc](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/2d617ccc78e8193d6b8e6a9a81f19a8974131de7))

## [1.66.1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.66.0...v1.66.1) (2026-03-02)


### Bug Fixes

* AuthController 분리 ([e69131f](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e69131f83ff304a4fcac8e7701c03b4243586a13))
* FQN ([44bcf7c](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/44bcf7cc62daf19bd247fe0f6fe706b48df64881))
* Redirct 방식 버그 수정 ([9bc4da2](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/9bc4da2612b29ff37f9a70da60eaeb5c945063e7))
* spotless ([81e0e78](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/81e0e783fbfafac53231c60563cca7479f1ac7cf))
* test링크 삭제 ([a126f28](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a126f28949bd52a45ad6e2cd506d1e4d39531d2b))
* 카카오 리다이렉트 방식 수정 ([4f001b1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/4f001b157c1c86b3fa6c6009b83362d5890bca40))

## [1.66.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.65.6...v1.66.0) (2026-03-02)


### Features

* 카카오 OAuth2 로그인 흐름 및 등록 처리 API 구현 (bug/425/kakao) ([e77da72](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e77da7221ab9a7a3cc2cdc84efe0584570850b05))
* 카카오 OAuth2 로그인 흐름 및 등록 처리 API 구현 (bug/425/kakao) ([fbd6155](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/fbd615596c84c5c1ff9bd3bfc6afd7e62db0a8b6))
* 테스트 환경에 카카오 OAuth2 클라이언트 관련 Mock Bean 추가 (bug/425/kakao) ([888728d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/888728d74ac8c41644ce0ba3bbfc33fb45db28f1))
* 테스트 환경에 카카오 OAuth2 클라이언트 관련 Mock Bean 추가 (bug/425/kakao) ([a163c2b](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a163c2b358b1160aefb21d3ef78a8bf92e92429e))
* 테스트 환경에 카카오 OAuth2 클라이언트 관련 Mock Bean 추가 (bug/425/kakao) ([52a4d0e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/52a4d0e252f7307ea18aacb96aa8a14e5be84cf1))

## [1.65.6](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.65.5...v1.65.6) (2026-03-01)


### Bug Fixes

* batch ([9d2e377](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/9d2e377c30e028307aafc3ad7eb935205ebb9445))
* batch ([e1b5758](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e1b57583a53e6a7b44f0c3fb837551fb1bdbf9c6))

## [1.65.5](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.65.4...v1.65.5) (2026-03-01)


### Bug Fixes

* checksum ([a83df33](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a83df334756ffe86860378da9225818d9a077b50))
* checksum ([155145b](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/155145b259086d566e24782c56542e49dc279699))
* spotless ([e5f0ea5](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e5f0ea58a7274b6232d30e0882758d01d9e1daed))

## [1.65.4](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.65.3...v1.65.4) (2026-03-01)


### Bug Fixes

* spotless ([a33e359](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a33e35943cf3698a47b194ef3df907babf1eb0ec))
* 닉네임 null ([a59ac9a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a59ac9a546a7c30e40e5b579859ad4ee8125609e))
* 컬럼 ([085f36d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/085f36d0f725578df11a9ddd90d00b33066046cf))

## [1.65.3](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.65.2...v1.65.3) (2026-03-01)


### Bug Fixes

* **security:** permit health check root endpoint ([550e50d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/550e50d5f8ac5013792d4baf20e4f61cbe649826))
* **security:** permit health check root endpoint ([31883c5](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/31883c547fe20ff58dac4639f9f24dda534267d2))

## [1.65.2](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.65.1...v1.65.2) (2026-03-01)


### Bug Fixes

* **health:** add root endpoint for ALB health checks ([9f9fbd3](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/9f9fbd32179f395d00b736c8313dcf8d4daff89f))

## [1.65.1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.65.0...v1.65.1) (2026-03-01)


### Bug Fixes

* 로그인 버그 수정 ([a955fce](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a955fced1344aa6d564ac3d811166738e7daedb7))
* 로그인 버그 수정 ([e294bfb](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e294bfb2aeed989884aeaabe3b8873f7843effbd))

## [1.65.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.64.1...v1.65.0) (2026-03-01)


### Features

* 카카오 소셜 로그인 redirect -&gt; OIDC로 변경 ([555341e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/555341edec479068f02de92ebaab7ead1b54560f))
* 카카오 소셜 로그인 redirect -&gt; OIDC로 변경 ([6778ebe](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/6778ebe877bab9505986dbb79094729d39d51a4c))


### Bug Fixes

* delete option fix it ([1123b99](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/1123b990cf90ac367991788d83ea96aef224f12f))
* spotless ([0f063d2](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/0f063d2420816a8e79b11fba32969f846d969903))
* spotless ([679516f](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/679516fda0c979081c3faea5fc89deb0f9983b2b))
* spotless ([043cc64](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/043cc64eed1a09f4db2ab5c04880d321ab45d422))
* test ([bf62958](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/bf629588b6eb22f451417fab055df6de8023b7ce))
* 로직 수정 ([62008b3](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/62008b3fa4999c168fd5cce91cdbf93ea7736f11))
* 애플 회원 삭제 기능 조건 변경 ([d26787a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/d26787acf7d4ebf314072571a6ad654be49198d9))
* 에러메시지 고도화 ([e70a782](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e70a782f75e9ef814bf67d23dd79d80dc404a2d5))
* 에러메시지 고도화 ([2511919](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/2511919b1a452f948e575577d457a5cc4baee1d3))

## [1.64.1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.64.0...v1.64.1) (2026-02-24)


### Bug Fixes

* bug ([5580de6](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/5580de6ae9d5918bbf1f899553cd5f08c8899163))
* 설정값 누락 해결 ([0d2ec09](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/0d2ec09afe9c742009e3cc68cf9bb963e8621f38))
* 설정값 누락 해결 ([7cd76e7](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/7cd76e72085db3fa266134dc3aa40a1f9ee9c5a7))

## [1.64.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.63.0...v1.64.0) (2026-02-23)


### Features

* 직무, 연차 삭제 ([296f74c](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/296f74c54ea60989b0606a056355f043ad441d4d))


### Bug Fixes

* column 누락 건 해결 ([a7b5778](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a7b57781a0db54919ce158e1eaf8b58c0333861a))
* spotless ([8954c08](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/8954c0859ca164530742b9d4191f93301ace4c6d))
* spotless ([03559f8](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/03559f8bff4a2eb978907bbdbd68b70c4535f5fb))

## [1.63.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.62.0...v1.63.0) (2026-02-22)


### Features

* 사주 기반 프롬프트 기능 개발 ([8e11a9c](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/8e11a9cb6547dd6dca41d24b88c4ee3b91da0131))
* 사주기반 조언 ([cbbd864](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/cbbd864c3fdd4a70477450d69cfbb01aaaf6c015))
* 사주기반 조언 기능 ([3f40197](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/3f40197f365867b91fce6998e9e36067e9c53ea8))
* 소셜(애플) 로그인 기능 구현 ([2827d8e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/2827d8eed3eaf1676c62c9984d173ac715e9d675))


### Bug Fixes

* FQN ([92af12b](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/92af12bf4687f98adfbb7e011d6a04f15b53fa0a))
* spotless ([6076023](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/607602336c7550caf7fb5c0fc24affccee020caf))
* spotless ([b93ce56](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/b93ce564b5f8193ebe2c66da0f1bf0cd4efcbcec))
* test ([75c3531](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/75c3531f982beccdd01268ca71d3c2cb1630f876))
* 지워진 설정 삭제 ([1d9e308](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/1d9e3081976658b7665cefd11c21c42f44031c86))
* 지워진 설정 삭제 ([fed85e4](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/fed85e42754ece6b5e8f8ae7aec4b8b1d1274daa))

## [1.62.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.61.0...v1.62.0) (2026-02-14)


### Features

* 사주 정보 관련 요청 필드 및 응답 내용 업데이트 ([6f93636](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/6f9363694d37c6e67e2214428814ac5685c3b728))

## [1.61.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.60.0...v1.61.0) (2026-02-14)


### Features

* 사주 정보 관련 요청 필드 및 응답 내용 업데이트 ([28165c1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/28165c16cbbd2cf548c2de73684c9723dda9f214))
* 사주 정보 관련 요청 필드 및 응답 내용 업데이트 (#없음) ([5b7b56e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/5b7b56eb617af64d4543fd3c2530b5474ca67fc9))

## [1.60.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.59.0...v1.60.0) (2026-02-14)


### Features

* Update ToDoRequest에 routine 필드 및 관련 업데이트 타입 추가 (#없음) ([518742b](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/518742b446de0079d18a2195472e0570a8857895))
* 사용자 프로필 조회 및 업데이트에 사주 정보 포함 지원 (#issue번호없음) ([4f31512](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/4f315125d0340186633931725a619862b7037f12))

## [1.59.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.58.0...v1.59.0) (2026-02-14)


### Features

* saju_infos 테이블 생성 및 ID 컬럼 데이터 타입 수정 ([#383](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/383)) ([637ada1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/637ada1c9dc5da1b1859fa1ea78290f735018d80))

## [1.58.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.57.0...v1.58.0) (2026-02-13)


### Features

* 사용자 사주 정보 및 관련 데이터 구조 수정 ([#383](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/383)) ([0a5a19b](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/0a5a19b0a83921759c8d28d8f4d184545236d29c))
* 사용자 사주 정보 추가 및 관련 데이터 구조 수정 ([#378](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/378)) ([c89886d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c89886d5d8ce3c8e1fe2b8b72ba7fc5d18e75ac2))
* 사용자 사주 정보 추가 및 관련 데이터 구조 수정 ([#378](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/378)) ([ee81904](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ee81904c17f9fc3557a2d705ce34a8ed53e64b59))

## [1.57.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.56.0...v1.57.0) (2026-02-07)


### Features

* 반복 요일 지정 로직 및 관련 데이터 구조 수정 ([#378](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/378)) ([b9ae535](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/b9ae5353df52455bde6f66205668bf8dfbc7d96b))
* 반복 요일 지정 로직 및 관련 데이터 구조 수정 ([#378](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/378)) ([b387fc2](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/b387fc2f53aff5b6a4ad2480ccc8f1ec7f82fa43))
* 반복 요일 지정 로직 및 관련 데이터 구조 수정 ([#378](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/378)) ([2a14f9e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/2a14f9ecde66e07bf97db559e955a7909dc5ad6a))

## [1.56.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.55.0...v1.56.0) (2026-02-07)


### Features

* 반복 요일 지정 로직 및 관련 데이터 구조 수정 ([#378](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/378)) ([59cb991](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/59cb9911e2d3d08cae9dd48e29706c323a1a0998))
* 반복 요일 지정 로직 추가 (fix: 단일 투두 수정 시 루틴 연결 유지하도록 변경 [#378](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/378)) ([f716116](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/f716116fdbbc34ab3ade1610624829101b5d9480))

## [1.55.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.54.1...v1.55.0) (2026-01-24)


### Features

* **222/kakao:** 외부 초대장 요청 API 및 디스코드 알림 기능 추가 ([fdbacac](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/fdbacacb63626be21e4b24bb7d6828d16080b83a))
* **222/kakao:** 카카오 소셜 회원가입 및 OAuth 계정 연결 로직 개선 ([a8f1c2e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a8f1c2ee763f70c19ee887debd6b118326477dc8)), closes [#222](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/222)
* **222/kakao:** 테스트 환경에서 보안 설정 재정의 및 의존성 주입 추가 ([fea0b58](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/fea0b585e1374cabb366124ac8a789e7f9612a96))
* **222:** 초대장 생성 API 테스트 및 컨트롤러 구현 ([8e4a1b6](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/8e4a1b61e2e8af413998b07c8714d7de3d26af58))
* **224/invitation:** DTO 및 컨트롤러 응답 구조 개선 ([9fab36d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/9fab36d30275e0991398e4054d534e849a4bba42))
* **224/invitation:** 초대장 생성 API 및 디스코드 알림 기능 추가 ([2d01458](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/2d01458100287ccbb04348197649d085255408f5))
* **224/invitation:** 초대장 생성 API 및 디스코드 알림 기능 추가 ([b1517bf](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/b1517bf02572b1bf8a5362a322437a7d97ed222e))
* **237/mentor:** MentorAdviceEntity에 isChecked 필드 변경 및 UserStatsEntity 수정 ([d46b276](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/d46b2765a7133a2a6e009cc577eef319da9fe187))
* **237/mentor:** Recommend plan 실행 시 현재 진행 목표 확인 및 추천 저장 기능 추가 ([8ca4b89](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/8ca4b8935949d9d84fe22d5aad9dcf700888d24d))
* **237/mentor:** 테스트를 위한 GrorongFixture 클래스 추가 ([1eb699a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/1eb699a5c78f230a00b8199f4b3cfd48ac1e940a))
* **237:** Mentor 조언 도메인 인터페이스 및 Mock 구현 추가 ([a16ed34](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a16ed34f4f5b28941ce07502a57d44badfc521e9))
* **237:** 목표 생성 시 멘토 정보 저장 및 반환 ([f6d065b](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/f6d065bcde59b930bd7a15d79854392cdc12ddc8))
* **237:** 목표 생성 시 멘토 정보 저장 및 반환 ([607b5aa](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/607b5aaed1c1db7647521ff5c47da7b85ce6b012))
* **237:** 테스트 코드 추가 및 도메인 검증 (이슈 번호 237) ([90a9340](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/90a934079c590637fba29a30285e2c3ef77a4118))
* **239:** 회고 테이블 생성 및 KPT 값 객체 도입 ([0465f95](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/0465f95b9cead4b762f5ba15e502520c563779a0))
* **239:** 회고 테이블 생성 및 KPT 값 객체 도입 ([c545b2e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c545b2e651ed722a43c8bed4d91f99f4ea1d68b0))
* **241/promotion:** 프로모션 등록 및 유효성 검증 로직 추가 ([fe29acf](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/fe29acfe10385e0e4d9bc55ebdd6e174fed786bf)), closes [#241](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/241)
* **242/grow:** 테스트 케이스 추가 및 API 문서화 진행 ([d2d0813](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/d2d0813774c047bd96766d3d79307d997525561c))
* **274:** 테스트용 목표 조회 유스케이스 테스트 코드 추가 ([02c48c0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/02c48c0d9d2938eb7a8d2ff302af136f5e0bc9b7))
* **281/ai:** mentor advice 처리 로직 변경 및 추천 플로우 개선 ([0d65302](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/0d653020de2e2112ab5bf876929700d70b19e1f5))
* **281/ai:** mentor advice 처리 로직 변경 및 추천 플로우 개선 ([a80f809](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a80f809c8de0f2cb41ceb3ab7344b9bc4aad0199))
* **281/ai:** 테스트 코드의 변수명 및 함수명 수정 및 불필요한 테스트 제거 ([7c6d680](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/7c6d6801f5c8d7e3849ad4609eee171254d55813))
* **281/ai:** 테스트 코드의 변수명 및 함수명 수정 및 불필요한 테스트 제거 ([0c8b0cd](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/0c8b0cd06c4c3ef22ad0bd5c0fe5b20231ecc22a))
* **288:** 프로모션 활성화 조건에 canBeUsed() 메서드 추가하여 사용 가능 여부 체크 기능 개선 ([3c8b107](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/3c8b107bf06f01d2e320fc2669e45b3f98376dfb))
* **288:** 프로모션 활성화 조건에 canBeUsed() 메서드 추가하여 사용 가능 여부 체크 기능 개선 ([672a946](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/672a94627f7418858b63a91aa5fe730881493f76))
* **300/goal:** goal 엔티티에 멘토 필드 추가 및 생성자 수정 ([0c8c2a9](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/0c8c2a9864a5ac8ee941f58597cbb33298983900))
* **300/goal:** goal 엔티티에 멘토 필드 추가 및 생성자 수정 ([e62fb2c](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e62fb2c2be6f483ba81bf23daedfc298fe3142c1))
* **314/ai:** 코드 포맷 수정 및 정렬 개선으로 가독성 향상 ([f68413a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/f68413ad719498a98d801ba9bea6c0e7f0ad3dd6))
* **314/ai:** 코드 포맷 수정 및 정렬 개선으로 가독성 향상 ([06f7f8e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/06f7f8e6e043d0ea0b5f0bf6bd2fe3a7151eef27))
* **314/ai:** 코드 포맷 수정 및 정렬 개선으로 가독성 향상 ([ef44e24](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ef44e2402a006326a11525cd2eb5feab1e15a0ef))
* **314/ai:** 코드 포맷 수정 및 정렬 개선으로 가독성 향상 ([c470251](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c470251281c608ff07a2a53592f1c42d96064d83))
* **333:** 도메인 목표와 행성 관련 소거 및 순환 행성 할당 로직 추가 ([9a40334](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/9a40334551fe558a0f3dbc19f06167bd2727f298))
* **333:** 도메인 및 인프라 구조 정리 및 리팩토링 진행 ([1d48464](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/1d4846485f788e29f997819d3f5795fff6f2d887))
* **333:** 목표 삭제 및 관련 도메인 기능 제거 ([c097c08](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c097c08d87aa6afa7842f10b1828b30ab6dab1d1))
* **333:** 목표 삭제 및 관련 도메인 기능 제거 ([4d4a856](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/4d4a8563cc2418496b974db048a0f9a8fe68e7ee))
* **334:** ToDo 관련 엔티티와 DTO에 중요도 및 루틴 정보 추가 및 변경 ([c442f86](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c442f86d9eaef482fcfd28a52c65095db7675bef))
* **334:** ToDo 관련 엔티티와 DTO에 중요도 및 루틴 정보 추가 및 변경 ([a6250dd](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a6250ddb6fd1fb033da0ff1fb696ef926fcbb934))
* **334:** 엔티티 및 DTO에 중요도 및 루틴 정보 추가 ([54b5227](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/54b52273d936334b3234b6a0d32f197672e987f3))
* **337/routine:** 루틴 관련 데이터베이스 구조 및 서비스 로직 추가 ([50157ca](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/50157ca38945ff76ad12435d6b55f6fa2a4dc007))
* **341/analysis:** 목표 분석 생성 기능 추가 ([0fe83a2](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/0fe83a29fe57e439afc03b99789e5f73866e8ba6))
* **341/analysis:** 목표 분석 생성 기능 추가 ([a644667](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a644667bdc4ee232041ef5451480fe422e3116c8))
* **341/analysis:** 목표 분석 생성 기능 추가 ([26a884d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/26a884db3aca4522d5fbaf3e27b4a3a73b2fac00))
* **341/analysis:** 목표 완료 검증 및 분석 데이터 생성 API 추가 ([e9b82a4](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e9b82a4c8ba2d86293fdf1a0968617a55ef39822))
* **341/analysis:** 목표 완료 검증 및 분석 데이터 생성 API 추가 ([4350d7e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/4350d7e43540f86849f927c223da7d8b85568213))
* **341/analysis:** 목표 완료 검증 및 분석 데이터 생성 API 추가 ([e636cf5](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e636cf529e773800f8c78cd28830164779169019))
* **341/analysis:** 목표 완료 검증 및 분석 데이터 생성 API 추가 ([7395570](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/739557007640e9aff9ba391c01d78667134ff3ae))
* **341/analysis:** 목표 완료 검증 및 분석 데이터 생성 API 추가 ([feb3ec7](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/feb3ec784f293ec99c49937c1af9d3de2747e5bc))
* **advice:** Enhance AI Mentor Advice Client and Scheduler logging ([1a03d55](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/1a03d55d525f70f874294f7887989a8ceb399b24))
* ai 서비스 이관 완료 ([e8835f3](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e8835f3129cf8cc432dd1ce444b93111bd840736))
* AS-IS 삭제 ([e97394f](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e97394f0e7dd5cdbf38c4529793069c7a361b442))
* **batch:** Implement asynchronous execution for mentor advice and g… ([ee5ac7a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ee5ac7a7aff05eb991a8f91a2c0ead1665b4b914))
* **batch:** Implement asynchronous execution for mentor advice and goal recommendation schedulers ([cd12a61](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/cd12a6110eaaac575bf088b1c512949d1dc55a47))
* flyway 추가 ([7c10d8d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/7c10d8df470b7dabbc440ed8b2fef34d67eb593b))
* Goal 생성자에 상태 필드 추가 및 초기화 로직 수정 ([284f240](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/284f240ee0beb4c8ccd5440ba6fb82588487fc74))
* Goal 생성자에 상태 필드 추가 및 초기화 로직 수정 ([19a5abb](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/19a5abbb11722f4d2bd83147ee52292596ad029f))
* **goalretrospect:** 생성 로직 적용 ([8c3131a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/8c3131ab0b22e05fb20d8269fda683abb39bc77b)), closes [#188](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/188)
* **goalretrospect:** 완료된 목표회고 조회 api 구현 ([7fc45de](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/7fc45ded5f7583504da60fb9be22a42665791d3c)), closes [#178](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/178)
* GoalStatus JSON Ignore 추가 ([f0280ba](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/f0280ba63788e5e3b306282eac0ed00e262eb601))
* **goal:** Update Goal class to remove JsonIgnore from updateStatus ([e6d9036](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e6d9036db07d78fbb6d06ce56e9301f91381f272))
* **goal:** updateStatus Mapper ([813732f](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/813732f02630d18d6489cc0e778be7f3d3766ed2)), closes [#197](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/197)
* GoalUpdateStatus 컬럼 추가 ([a65ea79](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a65ea797548d58c3ae20a92656b4ea4442142dff))
* **goal:** 단건 조회 개발 ([c257d89](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c257d8983bf8677ade4ffa869d69149f6b4f6d2a)), closes [#211](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/211)
* **goal:** 단건 조회 개발 ([919e7f1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/919e7f18e82d91fe34d2764bb11ebf9232a4d10f)), closes [#211](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/211)
* **goal:** 단건 조회 개발 ([efccfdc](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/efccfdcb0f357ebdea66582cfd75099af3d5f9f8)), closes [#211](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/211)
* **goal:** 목표 dto 수정 ([400dd48](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/400dd482eac049845ac041110b058cc93a24059b))
* **goal:** 목표 dto 수정 ([e6b44f9](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e6b44f97744248b617a08fa9cd2040f451d014b1)), closes [#214](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/214)
* **goal:** 이전 목표 멘토 팀쿡 지정 ([738a88e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/738a88e199fc81b59d1f2c4e5f03b851e62235ce))
* **goal:** 카테고리 enum에 레거시 항목 추가 ([#248](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/248)) ([6c9e129](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/6c9e1299cfac468eb38cf26f48193ffb5377dfea))
* **goal:** 카테고리 enum에 레거시 항목 추가 ([#248](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/248)) ([0413a4f](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/0413a4f15cf63e59c9962e3c55337a828eb6b87f))
* **kakao:** OAuth2 인증 흐름 개선 및 리다이렉션 처리 ([#222](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/222)) ([e7c46d1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e7c46d11f5bfa5f3f350aa644fbc6d540b63d60b))
* **kakao:** OAuth2 인증 흐름 개선 및 리다이렉션 처리 ([#222](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/222)) ([b7ab342](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/b7ab342adab5892b65cf00760d25189bffa0d61b))
* **mentor:** Implement AI Mentor Advice functionality ([89dcc70](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/89dcc700ab92b5f11a7d08280fcf27665de5e52a))
* **mentor:** Introduce goal recommendation functionality and batch processing ([a1fa89d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a1fa89d808a0d0c60da74f6cdc1b4f345226a9a9))
* **mentor:** 멘토의 조언과 목표 추천을 위해 데이터 수집 및 생성 구현 ([bbee167](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/bbee1679669097e57c411f1d58f6bf1acd289993))
* **mentor:** 멘토의 조언과 목표 추천을 위해 데이터 수집 및 생성 구현 ([6218c0b](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/6218c0b1c7ea906436de9916e3b4fb6dd4c3dd4c))
* **mentor:** 스케줄링 및 웹플럭스 지원을 통해 멘토 조언 기능 향상 ([0f48132](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/0f48132661dbbb33bfedb8ad688857aee358c572))
* merge fix ([26fedd8](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/26fedd8d6e7be9c0d7682dfeac7741c2f4025eed))
* Mission 로직 수정 ([f936d8a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/f936d8abb55790b5f335f9d6414d75483c8156c7))
* Mission 생성 로직 업데이트 ([7c13d8f](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/7c13d8fc6ccd857a430040bac17e3ef6f5a6852d))
* **notification:** NotificationService 인터페이스 추가 (bug/252/goal) ([e83f45b](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e83f45b3d1a65e25967784395f1c7b9fc14fe37c))
* OAuth 계정 엔티티 삭제 및 관련 수정 (이슈 [#222](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/222)) ([436f0d4](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/436f0d47905dd1dbb4e85587ec5d64cb22b17bed))
* **oauth:** User 토큰 저장 로직 추가 ([#123](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/123)) ([564556d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/564556dde3cb725b39577292211d4e3720965b98))
* **oauth:** User 토큰 저장 로직 추가 ([#123](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/123)) ([8fdbf90](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/8fdbf90b440fa503954bf1106f30945d959ec2a9))
* **oauth:** 카카오 가입 연동 ([2c48039](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/2c4803978efb2e6c7008707da3683284ccb97dbc))
* **oauth:** 카카오 가입 연동 ([afb46be](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/afb46bee2ddaed6058fe42b7d47cfe7175f45f2b))
* **oauth:** 카카오 가입 연동 완료 ([8f4be8d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/8f4be8dc84a7c2cf68fc679e12b18f88008f5b51))
* **oauth:** 카카오 로그인 연동 ([54a3231](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/54a32318583fee2909f25c87ee566fe21a0206ee))
* openapi3 서버 URL을 로컬에서 배포용 URL로 변경 ([#334](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/334)) ([4d3ddfd](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/4d3ddfd38d6301f352ede3122ce33af6eb19daa3))
* PlanRequestDto에서 content 필드의 유효성 검증 메시지 수정 ([#123](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/123)) ([0d1e12d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/0d1e12d24d1a69e035dac11b2f4aa0b602518269))
* **promotion:** promotions 테이블에 is_used 컬럼 추가 ([#241](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/241)) ([93bbddd](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/93bbddd9c1b05ba1b46e12951e948fe9781986a9))
* **retrospect:** api docs 적용 ([e58feb2](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e58feb24a77f999d71aa38083c1b59b4c521050c)), closes [#197](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/197)
* **retrospect:** 현재 주차 로직 반영 및 dto 수정 ([c820f4e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c820f4e0d8139cce6c645a18ee9457a64bbd50a0)), closes [#197](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/197)
* **retrospect:** 현재 주차 로직 반영 및 dto 수정 ([9b34ac7](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/9b34ac798e85a8ec827f8520ecffe6a6f4fbaa7a)), closes [#197](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/197)
* swagger 스키마 수정 및 ToDo API 개선 ([#334](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/334)) ([acdd15e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/acdd15eb9727b45e00a2e23fff4fc9db39960932))
* swagger 스키마 수정 및 ToDo API 응답값 일부 수정 ([#334](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/334)) ([395d817](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/395d817382ec3ec0904cdb700cf90580e302b9d7))
* today mission 생성 기능 구현 ([4233282](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/4233282e5fdd92b0287dd2040ade9c7137b6cbcb))
* today mission 완료 기능 구현 ([c4bf462](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c4bf462d1b73a098c9034e09f6e7dee075b81e74))
* today mission 조회 기능 구현 ([0a3f8e4](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/0a3f8e4da52c086cd6b386f850c0b8e1fe199727))
* todayMission 미션 클리어 기능 수정 ([a931b5d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a931b5d556351a26918a62a71f6d755a8883cc7d))
* todayMission 미션 클리어 기능 수정 ([5252dd4](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/5252dd402b75a096c5cf8033a2e36a459539792f))
* ToDo 및 Routine 관련 저장 및 조회 로직 개선 ([#337](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/337)) ([fbcbd39](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/fbcbd39615071e36503fd329e3efdc03f5855889))
* ToDo 응답 DTO 및 관련 매핑 로직 개선 ([#123](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/123)) ([09e51c6](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/09e51c6da9f2e58a3b301adbbbc489a4a21e49ac))
* ToDoEntity에 goalId 필드 추가 (이슈번호) ([ff46af4](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ff46af4d9926bb37c7bb4c547eccc13aa6728838))
* ToDoEntity에 goalId 필드 추가 및 관련 로직 수정 (이슈번호) ([c635a7b](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c635a7b00aa676438dc4e5d5860028350bd70c56))
* ToDo에 따른 GoalUpdateStatus 생성 ([b10f639](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/b10f639834c5ea0d96392089202f7d502b2bb7db))
* Update ToDoDTO, mapper, and domain to support goalId and importance ([#123](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/123)) ([c1a5c03](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c1a5c03b8a912d512f4dd2a7737b47ecb88cccec))
* UserPromotionMapEntity에서 사용 기록 관련 코드 제거 (issue [#281](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/281)) ([ae828c3](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ae828c39e860eb7a7d7f74b689b09187f88fc908))
* UserPromotionMapEntity에서 사용 기록 관련 코드 제거 (issue [#281](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/281)) ([42ec6e8](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/42ec6e8d52fb3f1be0be256d6470cd2a14e19129))
* UserResponse에 lastName 필드 추가 및 응답 매핑 수정 ([#369](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/369)) ([dac7e28](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/dac7e285bd208a17f90bcb548f02ee28f6af88e4))
* UserResponse에 lastName 필드 추가 및 응답 매핑 수정 ([#369](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/369)) ([311715c](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/311715c3452386f01b73570b863cb02b46e051ff))
* UserValidator에서 checkOAuthExists 제거, 관련 테스트 및 호출도 삭제 ([#334](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/334)) ([6d1876e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/6d1876e2b017d6e5c140fa827bcc1c1238f628ff))
* validate 수정 ([0dc04f7](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/0dc04f74b85acb6cd9022b5bcf48793198ae617a))
* 루틴 필드 및 삭제 옵션 지원 ([#337](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/337)) ([5015ea4](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/5015ea4bd15a90f986b46eb1043996632b489686))
* 목표 계획 정렬 로직 추가 (이슈 [#123](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/123)) ([26405d8](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/26405d83593c509902412bfbb8d62d9dc3c27116))
* 목표 조건 수정 ([8c873c5](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/8c873c5616f60c62db599e1b150df37e55a0078b))
* 목표 조회/생성/수정/삭제 API 추가 및 Swagger 스키마 갱신 ([#334](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/334)) ([906bb4f](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/906bb4f329fa0eb8a5fad5d66804d29aabadb9b8))
* 사용자 Last Name 필드 추가 및 관련 코드 수정 (issue/366) ([f880d40](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/f880d404b7be9ae6b2adc3e134535d0ada21dffd))
* 수정 ToDo 요청에 goalId와 important 필드 지원 ([#123](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/123)) ([12aebe7](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/12aebe773ac289a414827ca4fd71158cac7b7eaa))
* 수정 ToDo 요청에 goalId와 important 필드 지원 ([#123](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/123)) ([d0b7047](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/d0b70479862395a2f78b1b74fd4f03f2dbcf80b9))
* 연도별 목표 조회 기능 추가 및 관련 API, 서비스, 쿼리 구현 ([#274](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/274)) ([d14e807](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/d14e807c4622b4c44c77800d41631414886659ec))
* 예외 처리 강화를 위해 BadRequestException로 변경 (버그 293) ([91f3677](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/91f3677f5c2d213045184445de8d4cddd2463baa))
* 예외 처리 강화를 위해 BadRequestException로 변경 (버그 293) ([4f031c8](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/4f031c8eb6bf22032a0bd3e54a619d122bb7b73b))
* 예외 처리 강화를 위해 BadRequestException로 변경 (버그 293) ([32bcb14](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/32bcb14a2bca0853fa926147ff60fb67b9aa7788))
* 예외 처리 강화를 위해 BadRequestException로 변경 (버그 293) ([a680d1d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a680d1dcd100fba864a3374a8a673c19a7c0fbc6))
* 오늘의 미션(퀘스트) 기능 구현 ([8719c5f](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/8719c5f98ddc24e45af99c8694d0993e9429bc2b))
* 오늘의 미션(퀘스트) 기능 구현 ([7a68a56](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/7a68a568cb5fd7b5f2eeb4c4694992c5defd480e))
* 온보딩 조회, 수정 기능 구현 ([8551a2a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/8551a2aa815813559d7683dfaa2861c33dab95bf))
* 외부 초대장 요청 API 추가 (이슈 [#222](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/222)) ([7538718](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/7538718bb9b7dacb7e3b98af9f404729f65db506))
* 요청 DTO에 content 필드 추가 및 맵퍼 수정 (이슈 [#258](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/258)) ([1eb1353](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/1eb13533e9f1ec867c1ffe493adf460b38287d86))
* 요청 DTO에 content 필드 추가 및 맵퍼 수정 (이슈 [#258](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/258)) ([5c031e3](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/5c031e3989e173442e99ed60d61d810302fb5a55))
* 유효성 검사 추가 및 리트로스펙트 업데이트 로직 개선 ([#258](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/258)) ([89d8dba](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/89d8dba8396613724b612853994cd0ec51767e11))
* 이관 완료료 ([bd29b24](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/bd29b243339c7ee6a16578e10c1b83577b1a550a))
* 조건에 따른 목표 업데이트 분기 기능 구현 ([21c8590](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/21c8590e751e5d4b940cecc99d5c346d8d559afc))
* 종료 목표 최신순으로 조회 기능 추가 ([3157cb6](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/3157cb635a66a05d1a5afa9d7797bdc769e49f5a))
* 주간 목표 수정 기능 구현 ([b0fc1d1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/b0fc1d1cc7a452c3e2bb363a203072249ae7c354))
* 진행중인 목표 조회 ([067a9c4](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/067a9c45a58edb0faf3a9063a7988f758f21af71))
* 추천 계획 실행 시 목표 ID를 인자로 받도록 수정함 (bug/252) ([8c3d5ac](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/8c3d5ac1f72252fe3766291491a0020b4104e780))
* 환경 변수로 서버 포트 설정 변경 및 Dockerfile 수정 (#issue번호) ([dd1ea73](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/dd1ea735b522754422fe3018509ae9c8d793529f))
* 환경 변수로 서버 포트 설정 변경 및 Dockerfile 수정 (#issue번호) ([2463150](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/2463150ea30238c69ad157527a2dcb86df241e55))
* 환경 변수에 서버 포트 설정 추가 및 CI/CD 워크플로우 수정 (#issue번호) ([20c999e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/20c999e672e7de078f23003c0d7b6df55950ae75))
* 환경변수에 카카오 클라이언트 ID 및 Secret 추가 (이슈 [#223](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/223)) ([3b6164e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/3b6164e1ce83ba0fd2723b81b7bb3b8341bee36b))
* 환경변수에 카카오 클라이언트 ID 및 Secret 추가 (이슈 [#223](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/223)) ([70e56bd](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/70e56bd1caa0562bae22cb6c840690ecc15ae0c6))
* 환경설정 변경 및 데이터 값 업데이트 반영 (이슈 [#123](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/123)) ([847838a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/847838acefc02f94a83cab6afc383318d8601a28))
* 회고 내용(content) 필드 추가 및 유효성 검증 로직 구현 (bug/258/retrospect) ([585c47a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/585c47adbba1142aeec9a21c10f7df7f347fbcbc))
* 회고 내용(content) 필드 추가 및 유효성 검증 로직 구현 (bug/258/retrospect) ([1f40e48](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/1f40e482b9b881deb2929157b3c8d292edd3d497))


### Bug Fixes

* .github/workflows/cd-dev.yml에 환경 변수 추가 ([#334](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/334)) ([942a052](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/942a0520962bbc7b89aaa1e6f766e8ae1f99fde8))
* .github/workflows/pr-ci.yml에 dependency-graph 항목 추가 및 ([7b3d6b2](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/7b3d6b284e36ff268101deca5f623c326b20481d))
* .github/workflows/pr-ci.yml에 dependency-graph 항목 추가 및 의존성 ([2a94915](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/2a94915eb608c354817a7b63b71c0104e5879d55))
* .github/workflows/pr-ci.yml에 dependency-graph 항목 추가 및 의존성 갱신 옵션 적용 ([2ba32a5](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/2ba32a5a19add0519edde4c671e266c722c3fe0e))
* .release-please-config.json 업데이트 (issue [#123](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/123)) ([62d90dc](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/62d90dc1d6826bd9cf72e7af93eb59bd6e1778ad))
* .release-please-config.json에 "sequential-calls" 항목 추가 ([#123](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/123)) ([e10b5e5](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e10b5e57c24db73bc784b6f7e5d7e3d4149c51fb))
* **advice:** Add missing line for copywriting field in AiMentorAdviceResponse ([ab2a75f](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ab2a75f6bee3d60615a0b224658f426a962b8a6f))
* **advice:** Clean up equality and hashCode methods in AiMentorAdvice… ([49bcfe8](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/49bcfe8685fb2bfcff4133ba7ff6fbbcfe037d29))
* **advice:** Clean up equality and hashCode methods in AiMentorAdviceRequest ([f32f012](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/f32f0129d6f3b5e60ba6c1bbf44eaf8bb7d3dee7))
* **advice:** Enhance mentor advice and goal recommendation logic with prompt ID determination ([3e05f7d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/3e05f7d7cb0ffc51565351d82378d69cd265d554))
* **advice:** Remove recentTodos from MentorAdviceData and relate… ([492faa7](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/492faa73628a15b276380a555b4a1daa761a051a))
* **advice:** 오늘의 조언 내용 생성 추가 ([ea93b7e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ea93b7e2972c43e4adf11848038f22bd09c119d6))
* **advice:** 오늘의 조언 내용 생성 추가가 ([ea65f0d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ea65f0d875b326911b16375676c2959e52683b44))
* **batch:** Update BatchController for improved asynchronous execution and add scheduler status endpoint ([a057fba](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a057fba20bdd882d4ef0697c49bc5c5ea4c5e8f3))
* **ci:** Add AI_MENTOR_URL to deployment secrets in GitHub Actions wo… ([daede22](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/daede22e59d7b15876cb470f9d13bbbad8282908))
* **ci:** Add AI_MENTOR_URL to deployment secrets in GitHub Actions workflow ([a886294](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a886294e61b9da186c4e88aaff7081492076af4c))
* DiscordWebhookClient에서 하드코딩된 Webhook URL을 환경변수로 변경 (관련 이슈 없음) ([5b72d7c](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/5b72d7cb29afb7d67e9f6ddd5b87606eca50dfa1))
* Dockerfile에서 베이스 이미지를 openjdk:17에서 eclipse-temurin:17-jre-alpine으로 변경 (관련 이슈 없음) ([e864cf0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e864cf05e928ea99ecdcc52e58b45c2dba6a875c))
* entity 함수 생성 ([e86bd23](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e86bd23df0e887212799e5c82749123aca120a5f))
* entity 함수 생성 ([6e50ce8](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/6e50ce804f1a29fc9cf7c15ef060402c700395df))
* FQN ([ef022d1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ef022d11977bb5f9ce320d5c6c72c0766792477d))
* FQN ([7b4998d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/7b4998daf6dc482a69dc1416f634b6bb2732ec44))
* FQN ([d19fe3b](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/d19fe3be9d2800b106a65bb5eac3a6c404b36607))
* GetActiveUsersUseCase 구현 및 UserStatsService 테스트 추가 (이슈 [#325](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/325)) ([3fb5d64](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/3fb5d647534e30b2b1f77d032b4c55524edafd4c))
* GetActiveUsersUseCase 구현 및 UserStatsService 테스트 추가 (이슈 [#325](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/325)) ([a49b67e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a49b67ee7e3b75ee862b35fddb0f1b3c27b911cb))
* getContribution 삭제 ([3ad34fe](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/3ad34feca17aa35da70b92b7099e29573ec98abd))
* **goal:** Add mentor validation for goal recommendation logic ([b12717d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/b12717d5ac7a1aa276989ed46394a17010140cfd))
* **goal:** Add updateStatus field to GoalControllerTest descriptions ([af5a2f8](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/af5a2f8d077bfecb855c446adbc9b8ad2e603e8b))
* **goal:** plan content validation 수정 ([35d2b5a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/35d2b5a82b21bc7801da10e792c55e9d4e487034))
* **goal:** plans 업데이트 제거 ([0b6a84c](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/0b6a84c35edee468999c7d34ed103424c9cb0059))
* **goalrespect:** 패키지 경로 수정 ([ba424cf](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ba424cf0c5654ed09a7e922eb87dbbc63bda9333))
* **goalrespect:** 패키지 경로 수정 ([3cae8e1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/3cae8e181ff80d374f5c7f2349d3b12d5efa3dcf))
* **goalretrospect:** ai 연동 완료 ([f9ecb0b](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/f9ecb0bbf54eaf31917d5cd2ff88addf28cab976))
* **goalretrospect:** ai 연동 완료 ([c127163](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c127163e2c1d7b05f591b8bc655590fb61f1afdb)), closes [#200](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/200)
* **goalretrospect:** AWS_REGION ([c80e1ee](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c80e1eef27e2609b2d6814dd6fa4b535c62c1975))
* **goalretrospect:** Service 구현체로 변경 ([66cba5f](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/66cba5fdc3e494256ea90bf0c8eb06516e1693cb))
* **goalretrospect:** 목표 회고 생성시 이미 존재 여부 확인 로직 추가 ([9187a33](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/9187a333e82f4c51c20abf37bab2f3f828822830))
* **goalretrospect:** 목표 회고 생성시 이미 존재 여부 확인 로직 추가 ([4c184ef](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/4c184ef584c0f6731f733d272e8218cd39c4e424)), closes [#218](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/218)
* **goalretrospect:** 목표 회고 조회 연동 ([51edeaa](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/51edeaa4298dcc08c1be348fb24a8ff067378132))
* **goalretrospect:** 이름 변경 ([51435e5](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/51435e5378745b3d869ea3da347469efd120d3ff))
* goalValidator의 checkGoalDuration 호출 제거 (issue [#322](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/322)) ([f2b3ec3](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/f2b3ec3f27c037a7547a5544d9d1f4ff97e80967))
* goalValidator의 checkGoalDuration 호출 제거 (issue [#322](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/322)) ([0e0e685](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/0e0e68554fbbdcb0a278fcb8f3f5d36621c75335))
* **goal:** 주석 수정 ([ef69a91](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ef69a9169b6aca97d376dc6f5547b726d2a771cc))
* **imports:** Update import statement for PostConstruct to use Jakarta namespace ([be1beca](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/be1becaf78ff2455b962c7022480d07ea6670d58))
* InvitationRequest에서 휴대폰 번호 패턴 검증 제거 ([#224](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/224)) ([aba0273](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/aba0273a8b0dd0124965422673712ece2a319e20))
* InvitationRequest에서 휴대폰 번호 패턴 검증 제거 ([#224](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/224)) ([a9463ea](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a9463ea56c90f925703e345eb422142037ae5945))
* layer 수정 ([b6f3ebd](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/b6f3ebdb00125a0d6887b9bc15c1990f1f671374))
* merge test ([44f2319](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/44f2319e92ab89f5515f315a0626d99ae8bf83f4))
* merge test ([54bd7af](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/54bd7af2fc689de70e9808c034dae1f20d5dcc73))
* messages.properties 깨짐 해결 ([60a56fe](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/60a56fec479fcbc0c16ce7a78b6c1d271940eb95))
* null 체크 강화로 AI 응답의 output이 null인 경우 처리 (#issue번호) ([4fdc14a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/4fdc14af8dc78b2ea9a493583ed3636a531012e1))
* **oauth:** 개발 웹사이트 호스트 허용 목록에 devweb.grow-it.me 추가 ([#123](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/123)) ([d950f7c](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/d950f7c04df20fc8df6af54ebf413850413daf14))
* **oauth:** 추가 허용된 리다이렉트 호스트에 devweb.grow-it.me 포함 (#issue-number) ([3ec0a18](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/3ec0a183fe34970083f952004eaafcfddb798b4a))
* requestparam optional ([703afa1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/703afa15f165bf8581b1ce5fa77b2cdca711412a))
* requestparam optional ([9d0d566](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/9d0d56611b18690b7de1b7ea270d8cdc05eaac5e))
* RetrospectFixture에 UpdateRetrospectRequest 생성자 인자 추가 (bug/258/retrospect) ([830ca8a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/830ca8a6ca231cef4043c95d4534a14099e872c4))
* **scheduler:** Introduce asynchronous methods for daily and weekly recommendations ([b6c81b2](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/b6c81b264e101764ea427b5e3d9694f43c7150a5))
* spotless ([42ef393](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/42ef39304489349a4cb6be5a05bea5d515fc54ed))
* swagger-spec.js URL 및 데이터 타임스탬프 수정, version 변경 (issue [#123](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/123)) ([9816e6e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/9816e6ee0073d9356f0021b7f8fa4608937c4a0f))
* swagger-spec의 서버 URL을 localhost로 변경 및 예시 값 수정 ([#334](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/334)) ([e416ff1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e416ff122abd25c5fdf0fdf4e0b7106832991f22))
* test ([d3c3c95](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/d3c3c958c326bfb05f4f243e453fa445d47bcde1))
* test ([f22c28f](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/f22c28f4152a1b9a1ee4f6f3378055168d721f8a))
* test ([cc9024e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/cc9024eee26d9561ddc9e0084db6b19ff51a727e))
* test ([fb5f5b1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/fb5f5b1947679e29e801b3316eb55dbc787b377d))
* test ([76f8815](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/76f8815178a81943c695d4390437f855f324f4c2))
* test build error fixed ([b8ca6ec](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/b8ca6ec2a1ede1d72973289ca9639839da25ec61))
* **tests:** Reformat AiMentorAdviceClientImpl declaration for consistency ([98781e2](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/98781e24b5e76b7f5bdaebf5f453f408635c5bf6))
* todo 반복 설정 이슈 ([#369](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/369)) ([d2d6d16](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/d2d6d1640a4a0447678c950737a1f0a209d943ac))
* Transaction 붙이기 ([689aa66](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/689aa6620404db7b124ccb3f4dd58179e77258d9))
* Update UpdateUserCommand record 선언 방식 및 요청 매핑 방식 ([#366](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/366)) ([7c9be9a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/7c9be9afd192c1b66e7304cfb6c109f625dbd010))
* Update UpdateUserCommand 선언 방식과 요청 매핑 방식 ([#366](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/366)) ([f0d5328](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/f0d53282a2a9624f353de2184195ae024fe1152b))
* update안되는 부분해결 ([221c8e5](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/221c8e5b579dd2e7901d7aac5bd65b016d7ee1ee))
* 기존 루틴 관련 ToDo 삭제 로직 수정 및 ToDo 업데이트 방식 개선 (bug/363/todo) ([e48b295](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e48b295c06892b14bf396c72d4b6a737b836aa1e))
* 기존 루틴 관련 ToDo 삭제 로직 수정 및 ToDo 업데이트 방식 개선 (bug/363/todo) ([8ce8cc4](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/8ce8cc4f3769a748be59e237d8db343233612cd8))
* 단일 투두 수정 시 루틴 연결 유지하도록 변경 (bug/369/todo) ([7993761](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/7993761ac231da5e71b4f6141d3c327398c5df67))
* 단일 투두 수정 시 루틴 연결 유지하도록 변경 (bug/369/todo) ([3c1d0f5](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/3c1d0f52743f9798c202a0a08d7bab417cf2e0af))
* 모듈간 의존 수정 ([e5027dc](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e5027dc8c058dd022ab60b0a0a6f8ca42d9d9cac))
* 모듈간 의존 수정 ([7f1105d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/7f1105da75a81eae6b2a7d6cfa49c42970a113d4))
* 모듈간 의존 수정 ([20afe60](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/20afe6063ac9665c6467f44415a40d5fac28d2cf))
* 배포 워크플로우 YAML에서 불필요한 공백 제거 ([#123](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/123)) ([916ce88](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/916ce882bbf82107de934352f658a54c1638be66))
* 불필요한 예외 처리 제거 및 멘토 조언 생성 로직 정리 ([#123](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/123)) ([378c8f6](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/378c8f66497bc471ef376d0ce5a281c412211c95))
* 브랜치 상태 최신화 ([ad8467e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ad8467eaabe7221caeacfeabe1df4626b565df65))
* 사용되지 않는 클래스 제거 ([dc99bd6](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/dc99bd6d385a3d883a0958f247c1ae402de3f982))
* 사용되지 않는 함수 제거 ([8b18c42](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/8b18c42ec1673a3963a1fab692dd2ac1355d6e73))
* 사용자 엔티티 삭제 시 OAuth 계정 목록 클리어 ([#255](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/255)) ([c1369b0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c1369b0d7ae201fc0c443efed95f89b13fe3a26e))
* 사용자 엔티티 삭제 시 OAuth 계정 목록 클리어 ([#255](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/255)) ([071c2c2](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/071c2c2a1d6f30cb1273fc073e9b77ee0061a7d8))
* 삭제된 OAuth2UserRegistrar 클래스를 정리하고 관련 테스트 및 의존성 수정 ([#222](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/222)) ([4bf24c7](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/4bf24c733cf30b264cd944fac398677d12b5f6ce))
* 서버 URL을 개발 환경 주소로 업데이트 (개발용 서버 URL 변경) ([e8eb75b](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e8eb75b3807142349a3960ac25e300f32cb2f434))
* 서버 URL을 개발 환경 주소로 업데이트 (개발용 서버 URL 변경) ([af097e6](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/af097e657db67c264c35f381dd94d0d427767cf1))
* 서버 URL을 프로덕션 주소로 업데이트 (#이슈번호) ([107b384](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/107b384dbaf75324198e45beadf707579400c3bf))
* 서버 에러 시 디스코드 알림 전송 기능 추가 (BUG-252) ([c559e04](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c559e04ca95967c34280a5da234f670a9c21030b))
* 서울 타임존 적용 및 주 시작일 계산 로직 수정 ([#123](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/123)) ([c208fde](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c208fde2587aa5a4eae2f5c035f79016f645c6be))
* 시간대역 변경 ([2659b99](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/2659b992580825529f89eb89e467cefeae7b8c6e))
* 시간대역 변경 ([a10642c](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a10642c89e393fa497ce5d66255ddcb845453133))
* 유효성 검사 조건 수정 및 테스트 메서드 이름 변경 ([#311](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/311)) ([7fe091e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/7fe091ecbc8a3cd7690b9e804683317c85c2b1e4))
* 유효성 검사 조건 수정 및 테스트 메서드 이름 변경 ([#311](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/311)) ([ebacbc2](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ebacbc205276296c11639bb67874744919fb46b3))
* 조회시 초기화 ([12ee68c](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/12ee68c179387e1172973ebfb05fb35b5f4efac4))
* 충돌해결 ([8c853c7](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/8c853c73d3202762eb9ef3b810fb87fd665693aa))
* 코드 포매팅 및 가독성 향상 ([283104a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/283104af09d4854feb967966f1839ce44a048d12))
* 테이블 이름 변경으로 user_status를 user_stats로 수정 ([#123](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/123)) ([fb2ce89](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/fb2ce8927daf068d31f0b111bb0b64976b2db02f))
* 파일 위치 변경 ([9bd5f8e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/9bd5f8e90edb08ff27aa5eb3aca49d9a27cd9019))
* 파일 위치 변경 ([d39ab31](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/d39ab3151cd274d6b7c9286256349bdfff03c41a))
* 현재 목표 조회 및 멘토 조언 생성 로직 수정 (이슈 [#314](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/314)) ([b0f002e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/b0f002ede9cbfafabb486955a87188b6d01505a8))
* 현재 목표 조회 및 멘토 조언 생성 로직 수정 (이슈 [#314](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/314)) ([6768a92](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/6768a925a7f7dd0c93d7ca0cd06be96129b74b16))
* 환경 변수로 JWT 만료 시간 설정 추가 ([#123](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/123)) ([1961278](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/19612782c9f0296bf53b8173b4fe6aef0a342578))

## [1.54.1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.54.0...v1.54.1) (2026-01-24)


### Bug Fixes

* 단일 투두 수정 시 루틴 연결 유지하도록 변경 (bug/369/todo) ([7993761](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/7993761ac231da5e71b4f6141d3c327398c5df67))
* 단일 투두 수정 시 루틴 연결 유지하도록 변경 (bug/369/todo) ([3c1d0f5](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/3c1d0f52743f9798c202a0a08d7bab417cf2e0af))

## [1.54.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.53.0...v1.54.0) (2026-01-23)


### Features

* UserResponse에 lastName 필드 추가 및 응답 매핑 수정 ([#369](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/369)) ([dac7e28](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/dac7e285bd208a17f90bcb548f02ee28f6af88e4))
* UserResponse에 lastName 필드 추가 및 응답 매핑 수정 ([#369](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/369)) ([311715c](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/311715c3452386f01b73570b863cb02b46e051ff))


### Bug Fixes

* todo 반복 설정 이슈 ([#369](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/369)) ([d2d6d16](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/d2d6d1640a4a0447678c950737a1f0a209d943ac))
* Update UpdateUserCommand 선언 방식과 요청 매핑 방식 ([#366](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/366)) ([f0d5328](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/f0d53282a2a9624f353de2184195ae024fe1152b))

## [1.53.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.52.3...v1.53.0) (2026-01-23)


### Features

* 사용자 Last Name 필드 추가 및 관련 코드 수정 (issue/366) ([f880d40](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/f880d404b7be9ae6b2adc3e134535d0ada21dffd))


### Bug Fixes

* Update UpdateUserCommand record 선언 방식 및 요청 매핑 방식 ([#366](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/366)) ([7c9be9a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/7c9be9afd192c1b66e7304cfb6c109f625dbd010))

## [1.52.3](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.52.2...v1.52.3) (2026-01-13)


### Bug Fixes

* 기존 루틴 관련 ToDo 삭제 로직 수정 및 ToDo 업데이트 방식 개선 (bug/363/todo) ([e48b295](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e48b295c06892b14bf396c72d4b6a737b836aa1e))
* 기존 루틴 관련 ToDo 삭제 로직 수정 및 ToDo 업데이트 방식 개선 (bug/363/todo) ([8ce8cc4](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/8ce8cc4f3769a748be59e237d8db343233612cd8))

## [1.52.2](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.52.1...v1.52.2) (2026-01-06)


### Bug Fixes

* .github/workflows/pr-ci.yml에 dependency-graph 항목 추가 및 ([7b3d6b2](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/7b3d6b284e36ff268101deca5f623c326b20481d))

## [1.52.1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.52.0...v1.52.1) (2026-01-06)


### Bug Fixes

* .github/workflows/pr-ci.yml에 dependency-graph 항목 추가 및 의존성 갱신 옵션 적용 ([2ba32a5](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/2ba32a5a19add0519edde4c671e266c722c3fe0e))

## [1.52.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.51.0...v1.52.0) (2026-01-06)


### Features

* Goal 생성자에 상태 필드 추가 및 초기화 로직 수정 ([284f240](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/284f240ee0beb4c8ccd5440ba6fb82588487fc74))


### Bug Fixes

* .github/workflows/pr-ci.yml에 dependency-graph 항목 추가 및 의존성 ([2a94915](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/2a94915eb608c354817a7b63b71c0104e5879d55))
* .release-please-config.json에 "sequential-calls" 항목 추가 ([#123](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/123)) ([e10b5e5](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e10b5e57c24db73bc784b6f7e5d7e3d4149c51fb))

## [1.51.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.50.0...v1.51.0) (2026-01-06)


### Features

* Goal 생성자에 상태 필드 추가 및 초기화 로직 수정 ([19a5abb](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/19a5abbb11722f4d2bd83147ee52292596ad029f))

## [1.50.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.49.0...v1.50.0) (2026-01-05)


### Features

* ToDoEntity에 goalId 필드 추가 및 관련 로직 수정 (이슈번호) ([c635a7b](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c635a7b00aa676438dc4e5d5860028350bd70c56))

## [1.49.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.48.1...v1.49.0) (2026-01-05)


### Features

* ToDoEntity에 goalId 필드 추가 (이슈번호) ([ff46af4](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ff46af4d9926bb37c7bb4c547eccc13aa6728838))
* 환경설정 변경 및 데이터 값 업데이트 반영 (이슈 [#123](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/123)) ([847838a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/847838acefc02f94a83cab6afc383318d8601a28))

## [1.48.1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.48.0...v1.48.1) (2026-01-03)


### Bug Fixes

* swagger-spec.js URL 및 데이터 타임스탬프 수정, version 변경 (issue [#123](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/123)) ([9816e6e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/9816e6ee0073d9356f0021b7f8fa4608937c4a0f))

## [1.48.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.47.2...v1.48.0) (2026-01-03)


### Features

* **333:** 도메인 목표와 행성 관련 소거 및 순환 행성 할당 로직 추가 ([9a40334](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/9a40334551fe558a0f3dbc19f06167bd2727f298))
* **333:** 도메인 및 인프라 구조 정리 및 리팩토링 진행 ([1d48464](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/1d4846485f788e29f997819d3f5795fff6f2d887))
* **333:** 목표 삭제 및 관련 도메인 기능 제거 ([c097c08](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c097c08d87aa6afa7842f10b1828b30ab6dab1d1))
* **333:** 목표 삭제 및 관련 도메인 기능 제거 ([4d4a856](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/4d4a8563cc2418496b974db048a0f9a8fe68e7ee))
* **334:** ToDo 관련 엔티티와 DTO에 중요도 및 루틴 정보 추가 및 변경 ([c442f86](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c442f86d9eaef482fcfd28a52c65095db7675bef))
* **334:** ToDo 관련 엔티티와 DTO에 중요도 및 루틴 정보 추가 및 변경 ([a6250dd](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a6250ddb6fd1fb033da0ff1fb696ef926fcbb934))
* **334:** 엔티티 및 DTO에 중요도 및 루틴 정보 추가 ([54b5227](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/54b52273d936334b3234b6a0d32f197672e987f3))
* **337/routine:** 루틴 관련 데이터베이스 구조 및 서비스 로직 추가 ([50157ca](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/50157ca38945ff76ad12435d6b55f6fa2a4dc007))
* **341/analysis:** 목표 분석 생성 기능 추가 ([0fe83a2](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/0fe83a29fe57e439afc03b99789e5f73866e8ba6))
* **341/analysis:** 목표 분석 생성 기능 추가 ([a644667](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a644667bdc4ee232041ef5451480fe422e3116c8))
* **341/analysis:** 목표 분석 생성 기능 추가 ([26a884d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/26a884db3aca4522d5fbaf3e27b4a3a73b2fac00))
* **341/analysis:** 목표 완료 검증 및 분석 데이터 생성 API 추가 ([e9b82a4](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e9b82a4c8ba2d86293fdf1a0968617a55ef39822))
* **341/analysis:** 목표 완료 검증 및 분석 데이터 생성 API 추가 ([4350d7e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/4350d7e43540f86849f927c223da7d8b85568213))
* **341/analysis:** 목표 완료 검증 및 분석 데이터 생성 API 추가 ([e636cf5](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e636cf529e773800f8c78cd28830164779169019))
* **341/analysis:** 목표 완료 검증 및 분석 데이터 생성 API 추가 ([7395570](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/739557007640e9aff9ba391c01d78667134ff3ae))
* **341/analysis:** 목표 완료 검증 및 분석 데이터 생성 API 추가 ([feb3ec7](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/feb3ec784f293ec99c49937c1af9d3de2747e5bc))
* openapi3 서버 URL을 로컬에서 배포용 URL로 변경 ([#334](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/334)) ([4d3ddfd](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/4d3ddfd38d6301f352ede3122ce33af6eb19daa3))
* swagger 스키마 수정 및 ToDo API 개선 ([#334](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/334)) ([acdd15e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/acdd15eb9727b45e00a2e23fff4fc9db39960932))
* swagger 스키마 수정 및 ToDo API 응답값 일부 수정 ([#334](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/334)) ([395d817](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/395d817382ec3ec0904cdb700cf90580e302b9d7))
* ToDo 및 Routine 관련 저장 및 조회 로직 개선 ([#337](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/337)) ([fbcbd39](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/fbcbd39615071e36503fd329e3efdc03f5855889))
* ToDo 응답 DTO 및 관련 매핑 로직 개선 ([#123](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/123)) ([09e51c6](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/09e51c6da9f2e58a3b301adbbbc489a4a21e49ac))
* Update ToDoDTO, mapper, and domain to support goalId and importance ([#123](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/123)) ([c1a5c03](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c1a5c03b8a912d512f4dd2a7737b47ecb88cccec))
* UserValidator에서 checkOAuthExists 제거, 관련 테스트 및 호출도 삭제 ([#334](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/334)) ([6d1876e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/6d1876e2b017d6e5c140fa827bcc1c1238f628ff))
* 루틴 필드 및 삭제 옵션 지원 ([#337](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/337)) ([5015ea4](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/5015ea4bd15a90f986b46eb1043996632b489686))
* 목표 조회/생성/수정/삭제 API 추가 및 Swagger 스키마 갱신 ([#334](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/334)) ([906bb4f](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/906bb4f329fa0eb8a5fad5d66804d29aabadb9b8))
* 수정 ToDo 요청에 goalId와 important 필드 지원 ([#123](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/123)) ([12aebe7](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/12aebe773ac289a414827ca4fd71158cac7b7eaa))
* 수정 ToDo 요청에 goalId와 important 필드 지원 ([#123](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/123)) ([d0b7047](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/d0b70479862395a2f78b1b74fd4f03f2dbcf80b9))


### Bug Fixes

* .github/workflows/cd-dev.yml에 환경 변수 추가 ([#334](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/334)) ([942a052](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/942a0520962bbc7b89aaa1e6f766e8ae1f99fde8))
* .release-please-config.json 업데이트 (issue [#123](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/123)) ([62d90dc](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/62d90dc1d6826bd9cf72e7af93eb59bd6e1778ad))
* FQN ([ef022d1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ef022d11977bb5f9ce320d5c6c72c0766792477d))
* FQN ([7b4998d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/7b4998daf6dc482a69dc1416f634b6bb2732ec44))
* FQN ([d19fe3b](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/d19fe3be9d2800b106a65bb5eac3a6c404b36607))
* **oauth:** 개발 웹사이트 호스트 허용 목록에 devweb.grow-it.me 추가 ([#123](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/123)) ([d950f7c](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/d950f7c04df20fc8df6af54ebf413850413daf14))
* **oauth:** 추가 허용된 리다이렉트 호스트에 devweb.grow-it.me 포함 (#issue-number) ([3ec0a18](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/3ec0a183fe34970083f952004eaafcfddb798b4a))
* swagger-spec의 서버 URL을 localhost로 변경 및 예시 값 수정 ([#334](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/334)) ([e416ff1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e416ff122abd25c5fdf0fdf4e0b7106832991f22))
* test ([d3c3c95](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/d3c3c958c326bfb05f4f243e453fa445d47bcde1))
* test ([f22c28f](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/f22c28f4152a1b9a1ee4f6f3378055168d721f8a))
* test ([cc9024e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/cc9024eee26d9561ddc9e0084db6b19ff51a727e))
* test ([fb5f5b1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/fb5f5b1947679e29e801b3316eb55dbc787b377d))
* test ([76f8815](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/76f8815178a81943c695d4390437f855f324f4c2))
* Transaction 붙이기 ([689aa66](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/689aa6620404db7b124ccb3f4dd58179e77258d9))
* update안되는 부분해결 ([221c8e5](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/221c8e5b579dd2e7901d7aac5bd65b016d7ee1ee))
* 서버 URL을 개발 환경 주소로 업데이트 (개발용 서버 URL 변경) ([e8eb75b](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e8eb75b3807142349a3960ac25e300f32cb2f434))
* 서버 URL을 개발 환경 주소로 업데이트 (개발용 서버 URL 변경) ([af097e6](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/af097e657db67c264c35f381dd94d0d427767cf1))
* 서버 URL을 프로덕션 주소로 업데이트 (#이슈번호) ([107b384](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/107b384dbaf75324198e45beadf707579400c3bf))
* 시간대역 변경 ([2659b99](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/2659b992580825529f89eb89e467cefeae7b8c6e))
* 시간대역 변경 ([a10642c](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a10642c89e393fa497ce5d66255ddcb845453133))
* 조회시 초기화 ([12ee68c](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/12ee68c179387e1172973ebfb05fb35b5f4efac4))

## [1.47.2](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.47.1...v1.47.2) (2025-12-14)


### Bug Fixes

* DiscordWebhookClient에서 하드코딩된 Webhook URL을 환경변수로 변경 (관련 이슈 없음) ([5b72d7c](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/5b72d7cb29afb7d67e9f6ddd5b87606eca50dfa1))
* Dockerfile에서 베이스 이미지를 openjdk:17에서 eclipse-temurin:17-jre-alpine으로 변경 (관련 이슈 없음) ([e864cf0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e864cf05e928ea99ecdcc52e58b45c2dba6a875c))

## [1.47.1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.47.0...v1.47.1) (2025-11-30)


### Bug Fixes

* 서울 타임존 적용 및 주 시작일 계산 로직 수정 ([#123](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/123)) ([c208fde](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c208fde2587aa5a4eae2f5c035f79016f645c6be))

## [1.47.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.46.3...v1.47.0) (2025-10-19)


### Features

* **goal:** Update Goal class to remove JsonIgnore from updateStatus ([e6d9036](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e6d9036db07d78fbb6d06ce56e9301f91381f272))


### Bug Fixes

* **goal:** Add updateStatus field to GoalControllerTest descriptions ([af5a2f8](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/af5a2f8d077bfecb855c446adbc9b8ad2e603e8b))
* spotless ([42ef393](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/42ef39304489349a4cb6be5a05bea5d515fc54ed))

## [1.46.3](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.46.2...v1.46.3) (2025-10-18)


### Bug Fixes

* GetActiveUsersUseCase 구현 및 UserStatsService 테스트 추가 (이슈 [#325](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/325)) ([3fb5d64](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/3fb5d647534e30b2b1f77d032b4c55524edafd4c))
* GetActiveUsersUseCase 구현 및 UserStatsService 테스트 추가 (이슈 [#325](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/325)) ([a49b67e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a49b67ee7e3b75ee862b35fddb0f1b3c27b911cb))

## [1.46.2](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.46.1...v1.46.2) (2025-10-15)


### Bug Fixes

* goalValidator의 checkGoalDuration 호출 제거 (issue [#322](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/322)) ([f2b3ec3](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/f2b3ec3f27c037a7547a5544d9d1f4ff97e80967))
* goalValidator의 checkGoalDuration 호출 제거 (issue [#322](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/322)) ([0e0e685](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/0e0e68554fbbdcb0a278fcb8f3f5d36621c75335))

## [1.46.1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.46.0...v1.46.1) (2025-10-11)


### Bug Fixes

* 불필요한 예외 처리 제거 및 멘토 조언 생성 로직 정리 ([#123](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/123)) ([378c8f6](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/378c8f66497bc471ef376d0ce5a281c412211c95))

## [1.46.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.45.0...v1.46.0) (2025-10-10)


### Features

* **314/ai:** 코드 포맷 수정 및 정렬 개선으로 가독성 향상 ([f68413a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/f68413ad719498a98d801ba9bea6c0e7f0ad3dd6))
* **314/ai:** 코드 포맷 수정 및 정렬 개선으로 가독성 향상 ([06f7f8e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/06f7f8e6e043d0ea0b5f0bf6bd2fe3a7151eef27))

## [1.45.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.44.2...v1.45.0) (2025-10-10)


### Features

* **314/ai:** 코드 포맷 수정 및 정렬 개선으로 가독성 향상 ([ef44e24](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ef44e2402a006326a11525cd2eb5feab1e15a0ef))
* **314/ai:** 코드 포맷 수정 및 정렬 개선으로 가독성 향상 ([c470251](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c470251281c608ff07a2a53592f1c42d96064d83))


### Bug Fixes

* 현재 목표 조회 및 멘토 조언 생성 로직 수정 (이슈 [#314](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/314)) ([b0f002e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/b0f002ede9cbfafabb486955a87188b6d01505a8))
* 현재 목표 조회 및 멘토 조언 생성 로직 수정 (이슈 [#314](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/314)) ([6768a92](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/6768a925a7f7dd0c93d7ca0cd06be96129b74b16))

## [1.44.2](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.44.1...v1.44.2) (2025-10-10)


### Bug Fixes

* 유효성 검사 조건 수정 및 테스트 메서드 이름 변경 ([#311](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/311)) ([7fe091e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/7fe091ecbc8a3cd7690b9e804683317c85c2b1e4))
* 유효성 검사 조건 수정 및 테스트 메서드 이름 변경 ([#311](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/311)) ([ebacbc2](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ebacbc205276296c11639bb67874744919fb46b3))

## [1.44.1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.44.0...v1.44.1) (2025-10-09)


### Bug Fixes

* 테이블 이름 변경으로 user_status를 user_stats로 수정 ([#123](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/123)) ([fb2ce89](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/fb2ce8927daf068d31f0b111bb0b64976b2db02f))

## [1.44.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.43.1...v1.44.0) (2025-10-09)


### Features

* **oauth:** User 토큰 저장 로직 추가 ([#123](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/123)) ([564556d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/564556dde3cb725b39577292211d4e3720965b98))
* **oauth:** User 토큰 저장 로직 추가 ([#123](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/123)) ([8fdbf90](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/8fdbf90b440fa503954bf1106f30945d959ec2a9))

## [1.43.1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.43.0...v1.43.1) (2025-10-08)


### Bug Fixes

* 환경 변수로 JWT 만료 시간 설정 추가 ([#123](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/123)) ([1961278](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/19612782c9f0296bf53b8173b4fe6aef0a342578))

## [1.43.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.42.0...v1.43.0) (2025-10-04)


### Features

* PlanRequestDto에서 content 필드의 유효성 검증 메시지 수정 ([#123](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/123)) ([0d1e12d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/0d1e12d24d1a69e035dac11b2f4aa0b602518269))

## [1.42.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.41.0...v1.42.0) (2025-10-03)


### Features

* 목표 계획 정렬 로직 추가 (이슈 [#123](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/123)) ([26405d8](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/26405d83593c509902412bfbb8d62d9dc3c27116))


### Bug Fixes

* null 체크 강화로 AI 응답의 output이 null인 경우 처리 (#issue번호) ([4fdc14a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/4fdc14af8dc78b2ea9a493583ed3636a531012e1))

## [1.41.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.40.1...v1.41.0) (2025-10-03)


### Features

* **300/goal:** goal 엔티티에 멘토 필드 추가 및 생성자 수정 ([0c8c2a9](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/0c8c2a9864a5ac8ee941f58597cbb33298983900))
* **300/goal:** goal 엔티티에 멘토 필드 추가 및 생성자 수정 ([e62fb2c](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e62fb2c2be6f483ba81bf23daedfc298fe3142c1))

## [1.40.1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.40.0...v1.40.1) (2025-10-03)


### Bug Fixes

* **advice:** Clean up equality and hashCode methods in AiMentorAdvice… ([49bcfe8](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/49bcfe8685fb2bfcff4133ba7ff6fbbcfe037d29))
* **advice:** Clean up equality and hashCode methods in AiMentorAdviceRequest ([f32f012](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/f32f0129d6f3b5e60ba6c1bbf44eaf8bb7d3dee7))
* **advice:** Remove recentTodos from MentorAdviceData and relate… ([492faa7](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/492faa73628a15b276380a555b4a1daa761a051a))

## [1.40.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.39.1...v1.40.0) (2025-10-03)


### Features

* 예외 처리 강화를 위해 BadRequestException로 변경 (버그 293) ([91f3677](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/91f3677f5c2d213045184445de8d4cddd2463baa))
* 예외 처리 강화를 위해 BadRequestException로 변경 (버그 293) ([4f031c8](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/4f031c8eb6bf22032a0bd3e54a619d122bb7b73b))
* 예외 처리 강화를 위해 BadRequestException로 변경 (버그 293) ([32bcb14](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/32bcb14a2bca0853fa926147ff60fb67b9aa7788))
* 예외 처리 강화를 위해 BadRequestException로 변경 (버그 293) ([a680d1d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a680d1dcd100fba864a3374a8a673c19a7c0fbc6))

## [1.39.1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.39.0...v1.39.1) (2025-10-03)


### Bug Fixes

* **advice:** Add missing line for copywriting field in AiMentorAdviceResponse ([ab2a75f](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ab2a75f6bee3d60615a0b224658f426a962b8a6f))
* **advice:** 오늘의 조언 내용 생성 추가 ([ea93b7e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ea93b7e2972c43e4adf11848038f22bd09c119d6))
* **advice:** 오늘의 조언 내용 생성 추가가 ([ea65f0d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ea65f0d875b326911b16375676c2959e52683b44))

## [1.39.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.38.0...v1.39.0) (2025-10-03)


### Features

* **288:** 프로모션 활성화 조건에 canBeUsed() 메서드 추가하여 사용 가능 여부 체크 기능 개선 ([3c8b107](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/3c8b107bf06f01d2e320fc2669e45b3f98376dfb))
* **288:** 프로모션 활성화 조건에 canBeUsed() 메서드 추가하여 사용 가능 여부 체크 기능 개선 ([672a946](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/672a94627f7418858b63a91aa5fe730881493f76))

## [1.38.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.37.0...v1.38.0) (2025-10-02)


### Features

* **281/ai:** 테스트 코드의 변수명 및 함수명 수정 및 불필요한 테스트 제거 ([7c6d680](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/7c6d6801f5c8d7e3849ad4609eee171254d55813))
* **281/ai:** 테스트 코드의 변수명 및 함수명 수정 및 불필요한 테스트 제거 ([0c8b0cd](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/0c8b0cd06c4c3ef22ad0bd5c0fe5b20231ecc22a))
* UserPromotionMapEntity에서 사용 기록 관련 코드 제거 (issue [#281](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/281)) ([ae828c3](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ae828c39e860eb7a7d7f74b689b09187f88fc908))
* UserPromotionMapEntity에서 사용 기록 관련 코드 제거 (issue [#281](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/281)) ([42ec6e8](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/42ec6e8d52fb3f1be0be256d6470cd2a14e19129))

## [1.37.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.36.1...v1.37.0) (2025-10-02)


### Features

* **241/promotion:** 프로모션 등록 및 유효성 검증 로직 추가 ([fe29acf](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/fe29acfe10385e0e4d9bc55ebdd6e174fed786bf)), closes [#241](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/241)
* **281/ai:** mentor advice 처리 로직 변경 및 추천 플로우 개선 ([0d65302](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/0d653020de2e2112ab5bf876929700d70b19e1f5))
* **281/ai:** mentor advice 처리 로직 변경 및 추천 플로우 개선 ([a80f809](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a80f809c8de0f2cb41ceb3ab7344b9bc4aad0199))
* **promotion:** promotions 테이블에 is_used 컬럼 추가 ([#241](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/241)) ([93bbddd](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/93bbddd9c1b05ba1b46e12951e948fe9781986a9))

## [1.36.1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.36.0...v1.36.1) (2025-09-28)


### Bug Fixes

* **advice:** Enhance mentor advice and goal recommendation logic with prompt ID determination ([3e05f7d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/3e05f7d7cb0ffc51565351d82378d69cd265d554))
* **batch:** Update BatchController for improved asynchronous execution and add scheduler status endpoint ([a057fba](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a057fba20bdd882d4ef0697c49bc5c5ea4c5e8f3))
* **goal:** Add mentor validation for goal recommendation logic ([b12717d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/b12717d5ac7a1aa276989ed46394a17010140cfd))

## [1.36.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.35.0...v1.36.0) (2025-09-28)


### Features

* **batch:** Implement asynchronous execution for mentor advice and g… ([ee5ac7a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ee5ac7a7aff05eb991a8f91a2c0ead1665b4b914))
* **batch:** Implement asynchronous execution for mentor advice and goal recommendation schedulers ([cd12a61](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/cd12a6110eaaac575bf088b1c512949d1dc55a47))


### Bug Fixes

* **scheduler:** Introduce asynchronous methods for daily and weekly recommendations ([b6c81b2](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/b6c81b264e101764ea427b5e3d9694f43c7150a5))
* **tests:** Reformat AiMentorAdviceClientImpl declaration for consistency ([98781e2](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/98781e24b5e76b7f5bdaebf5f453f408635c5bf6))

## [1.35.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.34.1...v1.35.0) (2025-09-28)


### Features

* **advice:** Enhance AI Mentor Advice Client and Scheduler logging ([1a03d55](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/1a03d55d525f70f874294f7887989a8ceb399b24))


### Bug Fixes

* **imports:** Update import statement for PostConstruct to use Jakarta namespace ([be1beca](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/be1becaf78ff2455b962c7022480d07ea6670d58))

## [1.34.1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.34.0...v1.34.1) (2025-09-28)


### Bug Fixes

* **ci:** Add AI_MENTOR_URL to deployment secrets in GitHub Actions wo… ([daede22](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/daede22e59d7b15876cb470f9d13bbbad8282908))
* **ci:** Add AI_MENTOR_URL to deployment secrets in GitHub Actions workflow ([a886294](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a886294e61b9da186c4e88aaff7081492076af4c))

## [1.34.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.33.0...v1.34.0) (2025-09-28)


### Features

* **mentor:** Implement AI Mentor Advice functionality ([89dcc70](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/89dcc700ab92b5f11a7d08280fcf27665de5e52a))
* **mentor:** Introduce goal recommendation functionality and batch processing ([a1fa89d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a1fa89d808a0d0c60da74f6cdc1b4f345226a9a9))
* **mentor:** 멘토의 조언과 목표 추천을 위해 데이터 수집 및 생성 구현 ([bbee167](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/bbee1679669097e57c411f1d58f6bf1acd289993))
* **mentor:** 멘토의 조언과 목표 추천을 위해 데이터 수집 및 생성 구현 ([6218c0b](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/6218c0b1c7ea906436de9916e3b4fb6dd4c3dd4c))
* **mentor:** 스케줄링 및 웹플럭스 지원을 통해 멘토 조언 기능 향상 ([0f48132](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/0f48132661dbbb33bfedb8ad688857aee358c572))

## [1.33.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.32.0...v1.33.0) (2025-09-28)


### Features

* 요청 DTO에 content 필드 추가 및 맵퍼 수정 (이슈 [#258](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/258)) ([1eb1353](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/1eb13533e9f1ec867c1ffe493adf460b38287d86))
* 요청 DTO에 content 필드 추가 및 맵퍼 수정 (이슈 [#258](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/258)) ([5c031e3](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/5c031e3989e173442e99ed60d61d810302fb5a55))

## [1.32.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.31.0...v1.32.0) (2025-09-27)


### Features

* 유효성 검사 추가 및 리트로스펙트 업데이트 로직 개선 ([#258](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/258)) ([89d8dba](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/89d8dba8396613724b612853994cd0ec51767e11))


### Bug Fixes

* RetrospectFixture에 UpdateRetrospectRequest 생성자 인자 추가 (bug/258/retrospect) ([830ca8a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/830ca8a6ca231cef4043c95d4534a14099e872c4))

## [1.31.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.30.1...v1.31.0) (2025-09-27)


### Features

* 회고 내용(content) 필드 추가 및 유효성 검증 로직 구현 (bug/258/retrospect) ([585c47a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/585c47adbba1142aeec9a21c10f7df7f347fbcbc))
* 회고 내용(content) 필드 추가 및 유효성 검증 로직 구현 (bug/258/retrospect) ([1f40e48](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/1f40e482b9b881deb2929157b3c8d292edd3d497))

## [1.30.1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.30.0...v1.30.1) (2025-09-27)


### Bug Fixes

* 사용자 엔티티 삭제 시 OAuth 계정 목록 클리어 ([#255](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/255)) ([c1369b0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c1369b0d7ae201fc0c443efed95f89b13fe3a26e))
* 사용자 엔티티 삭제 시 OAuth 계정 목록 클리어 ([#255](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/255)) ([071c2c2](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/071c2c2a1d6f30cb1273fc073e9b77ee0061a7d8))

## [1.30.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.29.0...v1.30.0) (2025-09-27)


### Features

* **notification:** NotificationService 인터페이스 추가 (bug/252/goal) ([e83f45b](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e83f45b3d1a65e25967784395f1c7b9fc14fe37c))
* 추천 계획 실행 시 목표 ID를 인자로 받도록 수정함 (bug/252) ([8c3d5ac](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/8c3d5ac1f72252fe3766291491a0020b4104e780))


### Bug Fixes

* 서버 에러 시 디스코드 알림 전송 기능 추가 (BUG-252) ([c559e04](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c559e04ca95967c34280a5da234f670a9c21030b))

## [1.29.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.28.0...v1.29.0) (2025-09-26)


### Features

* **237/mentor:** MentorAdviceEntity에 isChecked 필드 변경 및 UserStatsEntity 수정 ([d46b276](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/d46b2765a7133a2a6e009cc577eef319da9fe187))
* **237/mentor:** Recommend plan 실행 시 현재 진행 목표 확인 및 추천 저장 기능 추가 ([8ca4b89](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/8ca4b8935949d9d84fe22d5aad9dcf700888d24d))
* **237/mentor:** 테스트를 위한 GrorongFixture 클래스 추가 ([1eb699a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/1eb699a5c78f230a00b8199f4b3cfd48ac1e940a))
* **237:** Mentor 조언 도메인 인터페이스 및 Mock 구현 추가 ([a16ed34](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a16ed34f4f5b28941ce07502a57d44badfc521e9))
* **237:** 목표 생성 시 멘토 정보 저장 및 반환 ([f6d065b](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/f6d065bcde59b930bd7a15d79854392cdc12ddc8))
* **237:** 목표 생성 시 멘토 정보 저장 및 반환 ([607b5aa](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/607b5aaed1c1db7647521ff5c47da7b85ce6b012))
* **237:** 테스트 코드 추가 및 도메인 검증 (이슈 번호 237) ([90a9340](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/90a934079c590637fba29a30285e2c3ef77a4118))
* **239:** 회고 테이블 생성 및 KPT 값 객체 도입 ([0465f95](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/0465f95b9cead4b762f5ba15e502520c563779a0))
* **239:** 회고 테이블 생성 및 KPT 값 객체 도입 ([c545b2e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c545b2e651ed722a43c8bed4d91f99f4ea1d68b0))
* **242/grow:** 테스트 케이스 추가 및 API 문서화 진행 ([d2d0813](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/d2d0813774c047bd96766d3d79307d997525561c))
* **goal:** 이전 목표 멘토 팀쿡 지정 ([738a88e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/738a88e199fc81b59d1f2c4e5f03b851e62235ce))
* **goal:** 카테고리 enum에 레거시 항목 추가 ([#248](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/248)) ([6c9e129](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/6c9e1299cfac468eb38cf26f48193ffb5377dfea))
* **goal:** 카테고리 enum에 레거시 항목 추가 ([#248](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/248)) ([0413a4f](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/0413a4f15cf63e59c9962e3c55337a828eb6b87f))
* 환경변수에 카카오 클라이언트 ID 및 Secret 추가 (이슈 [#223](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/223)) ([3b6164e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/3b6164e1ce83ba0fd2723b81b7bb3b8341bee36b))
* 환경변수에 카카오 클라이언트 ID 및 Secret 추가 (이슈 [#223](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/223)) ([70e56bd](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/70e56bd1caa0562bae22cb6c840690ecc15ae0c6))


### Bug Fixes

* 코드 포매팅 및 가독성 향상 ([283104a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/283104af09d4854feb967966f1839ce44a048d12))

## [1.28.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.27.0...v1.28.0) (2025-09-15)


### Features

* **kakao:** OAuth2 인증 흐름 개선 및 리다이렉션 처리 ([#222](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/222)) ([e7c46d1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e7c46d11f5bfa5f3f350aa644fbc6d540b63d60b))
* **kakao:** OAuth2 인증 흐름 개선 및 리다이렉션 처리 ([#222](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/222)) ([b7ab342](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/b7ab342adab5892b65cf00760d25189bffa0d61b))
* 외부 초대장 요청 API 추가 (이슈 [#222](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/222)) ([7538718](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/7538718bb9b7dacb7e3b98af9f404729f65db506))

## [1.27.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.26.0...v1.27.0) (2025-09-15)


### Features

* **222/kakao:** 외부 초대장 요청 API 및 디스코드 알림 기능 추가 ([fdbacac](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/fdbacacb63626be21e4b24bb7d6828d16080b83a))
* **222/kakao:** 테스트 환경에서 보안 설정 재정의 및 의존성 주입 추가 ([fea0b58](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/fea0b585e1374cabb366124ac8a789e7f9612a96))
* **222:** 초대장 생성 API 테스트 및 컨트롤러 구현 ([8e4a1b6](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/8e4a1b61e2e8af413998b07c8714d7de3d26af58))

## [1.26.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.25.0...v1.26.0) (2025-09-14)


### Features

* **224/invitation:** DTO 및 컨트롤러 응답 구조 개선 ([9fab36d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/9fab36d30275e0991398e4054d534e849a4bba42))
* **224/invitation:** 초대장 생성 API 및 디스코드 알림 기능 추가 ([2d01458](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/2d01458100287ccbb04348197649d085255408f5))
* **224/invitation:** 초대장 생성 API 및 디스코드 알림 기능 추가 ([b1517bf](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/b1517bf02572b1bf8a5362a322437a7d97ed222e))
* 오늘의 미션(퀘스트) 기능 구현 ([8719c5f](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/8719c5f98ddc24e45af99c8694d0993e9429bc2b))
* 오늘의 미션(퀘스트) 기능 구현 ([7a68a56](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/7a68a568cb5fd7b5f2eeb4c4694992c5defd480e))


### Bug Fixes

* InvitationRequest에서 휴대폰 번호 패턴 검증 제거 ([#224](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/224)) ([aba0273](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/aba0273a8b0dd0124965422673712ece2a319e20))
* InvitationRequest에서 휴대폰 번호 패턴 검증 제거 ([#224](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/224)) ([a9463ea](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a9463ea56c90f925703e345eb422142037ae5945))

## [1.25.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.24.1...v1.25.0) (2025-08-30)


### Features

* Mission 로직 수정 ([f936d8a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/f936d8abb55790b5f335f9d6414d75483c8156c7))


### Bug Fixes

* 충돌해결 ([8c853c7](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/8c853c73d3202762eb9ef3b810fb87fd665693aa))

## [1.24.1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.24.0...v1.24.1) (2025-08-29)


### Bug Fixes

* **goalretrospect:** 목표 회고 생성시 이미 존재 여부 확인 로직 추가 ([9187a33](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/9187a333e82f4c51c20abf37bab2f3f828822830))
* **goalretrospect:** 목표 회고 생성시 이미 존재 여부 확인 로직 추가 ([4c184ef](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/4c184ef584c0f6731f733d272e8218cd39c4e424)), closes [#218](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/218)

## [1.24.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.23.0...v1.24.0) (2025-08-25)


### Features

* **goal:** 목표 dto 수정 ([400dd48](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/400dd482eac049845ac041110b058cc93a24059b))
* **goal:** 목표 dto 수정 ([e6b44f9](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e6b44f97744248b617a08fa9cd2040f451d014b1)), closes [#214](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/214)

## [1.23.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.22.0...v1.23.0) (2025-08-23)


### Features

* **goal:** 단건 조회 개발 ([c257d89](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c257d8983bf8677ade4ffa869d69149f6b4f6d2a)), closes [#211](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/211)
* **goal:** 단건 조회 개발 ([919e7f1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/919e7f18e82d91fe34d2764bb11ebf9232a4d10f)), closes [#211](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/211)
* **goal:** 단건 조회 개발 ([efccfdc](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/efccfdcb0f357ebdea66582cfd75099af3d5f9f8)), closes [#211](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/211)

## [1.22.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.21.0...v1.22.0) (2025-08-18)


### Features

* merge fix ([26fedd8](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/26fedd8d6e7be9c0d7682dfeac7741c2f4025eed))


### Bug Fixes

* merge test ([44f2319](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/44f2319e92ab89f5515f315a0626d99ae8bf83f4))
* merge test ([54bd7af](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/54bd7af2fc689de70e9808c034dae1f20d5dcc73))

## [1.21.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.20.0...v1.21.0) (2025-08-18)


### Features

* 주간 목표 수정 기능 구현 ([b0fc1d1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/b0fc1d1cc7a452c3e2bb363a203072249ae7c354))

## [1.20.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.19.2...v1.20.0) (2025-08-16)


### Features

* **goalretrospect:** 완료된 목표회고 조회 api 구현 ([7fc45de](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/7fc45ded5f7583504da60fb9be22a42665791d3c)), closes [#178](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/178)
* **goal:** updateStatus Mapper ([813732f](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/813732f02630d18d6489cc0e778be7f3d3766ed2)), closes [#197](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/197)
* **retrospect:** api docs 적용 ([e58feb2](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e58feb24a77f999d71aa38083c1b59b4c521050c)), closes [#197](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/197)
* **retrospect:** 현재 주차 로직 반영 및 dto 수정 ([c820f4e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c820f4e0d8139cce6c645a18ee9457a64bbd50a0)), closes [#197](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/197)
* **retrospect:** 현재 주차 로직 반영 및 dto 수정 ([9b34ac7](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/9b34ac798e85a8ec827f8520ecffe6a6f4fbaa7a)), closes [#197](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/197)
* validate 수정 ([0dc04f7](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/0dc04f74b85acb6cd9022b5bcf48793198ae617a))
* 온보딩 조회, 수정 기능 구현 ([8551a2a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/8551a2aa815813559d7683dfaa2861c33dab95bf))
* 조건에 따른 목표 업데이트 분기 기능 구현 ([21c8590](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/21c8590e751e5d4b940cecc99d5c346d8d559afc))


### Bug Fixes

* **goal:** plan content validation 수정 ([35d2b5a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/35d2b5a82b21bc7801da10e792c55e9d4e487034))
* **goal:** plans 업데이트 제거 ([0b6a84c](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/0b6a84c35edee468999c7d34ed103424c9cb0059))
* **goalretrospect:** ai 연동 완료 ([f9ecb0b](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/f9ecb0bbf54eaf31917d5cd2ff88addf28cab976))
* **goalretrospect:** ai 연동 완료 ([c127163](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c127163e2c1d7b05f591b8bc655590fb61f1afdb)), closes [#200](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/200)
* **goal:** 주석 수정 ([ef69a91](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ef69a9169b6aca97d376dc6f5547b726d2a771cc))
* requestparam optional ([703afa1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/703afa15f165bf8581b1ce5fa77b2cdca711412a))
* requestparam optional ([9d0d566](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/9d0d56611b18690b7de1b7ea270d8cdc05eaac5e))
* test build error fixed ([b8ca6ec](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/b8ca6ec2a1ede1d72973289ca9639839da25ec61))

## [1.19.2](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.19.1...v1.19.2) (2025-08-16)


### Bug Fixes

* 파일 위치 변경 ([9bd5f8e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/9bd5f8e90edb08ff27aa5eb3aca49d9a27cd9019))
* 파일 위치 변경 ([d39ab31](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/d39ab3151cd274d6b7c9286256349bdfff03c41a))

## [1.19.1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.19.0...v1.19.1) (2025-08-16)


### Bug Fixes

* 모듈간 의존 수정 ([e5027dc](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e5027dc8c058dd022ab60b0a0a6f8ca42d9d9cac))
* 모듈간 의존 수정 ([7f1105d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/7f1105da75a81eae6b2a7d6cfa49c42970a113d4))

## [1.19.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.18.0...v1.19.0) (2025-08-15)


### Features

* **goalretrospect:** 생성 로직 적용 ([8c3131a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/8c3131ab0b22e05fb20d8269fda683abb39bc77b)), closes [#188](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/188)


### Bug Fixes

* **goalretrospect:** AWS_REGION ([c80e1ee](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c80e1eef27e2609b2d6814dd6fa4b535c62c1975))
* **goalretrospect:** Service 구현체로 변경 ([66cba5f](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/66cba5fdc3e494256ea90bf0c8eb06516e1693cb))
* **goalretrospect:** 이름 변경 ([51435e5](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/51435e5378745b3d869ea3da347469efd120d3ff))

## [1.18.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.17.0...v1.18.0) (2025-08-11)


### Features

* AS-IS 삭제 ([e97394f](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e97394f0e7dd5cdbf38c4529793069c7a361b442))
* **goal:** 메세지 수정 ([ca0a1d4](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ca0a1d447773bc3b0dfdd788929316a5af4ff17e))
* **goal:** 목표 수정 api 추가 ([ccb0fd7](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ccb0fd720ccaa1fd1aee5f8b06d7699ae92a9752))
* **goal:** 목표 수정 연동 완료 ([eacea80](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/eacea804d56ad55c6a3861b88e27723cf7c94575))
* **goal:** 목표 수정 연동 완료 ([8992ab0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/8992ab01e02f90d72b65ef03e5b1905713aef135))
* **goal:** 목표 수정 테스트 코드 작성 ([ba4fa2c](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ba4fa2cde8106792f899e7c970acdd9922a10bdf)), closes [#164](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/164)
* **goal:** 목표 수정 테스트 코드 작성 ([0421dd2](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/0421dd2bfeb28b3f418dfa3804e58f225c47be36)), closes [#164](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/164)
* 목표 생성 조건 변경 ([d9aed04](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/d9aed044b1d774a05fcaccbc39681509b5fd092b))
* 목표 조건 수정 ([8c873c5](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/8c873c5616f60c62db599e1b150df37e55a0078b))
* 에러메시지 처리 ([5fb773e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/5fb773e4336c368f8d76e35f91ba10a008fc976e))
* 종료 목표 리스트 조회 ([6d49b90](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/6d49b909d88458a479317882e56502a258d6475a))
* 종료 목표 최신순으로 조회 기능 추가 ([3157cb6](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/3157cb635a66a05d1a5afa9d7797bdc769e49f5a))
* 진행중인 목표 조회 ([067a9c4](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/067a9c45a58edb0faf3a9063a7988f758f21af71))
* 진행중인 목표, 종료된 목표 기능 구현 ([572bd56](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/572bd56f83f4e393aa3107dd96c051af59a07c67))


### Bug Fixes

* entity 함수 생성 ([e86bd23](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e86bd23df0e887212799e5c82749123aca120a5f))
* entity 함수 생성 ([6e50ce8](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/6e50ce804f1a29fc9cf7c15ef060402c700395df))
* 사용되지 않는 클래스 제거 ([dc99bd6](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/dc99bd6d385a3d883a0958f247c1ae402de3f982))
* 사용되지 않는 함수 제거 ([8b18c42](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/8b18c42ec1673a3963a1fab692dd2ac1355d6e73))
* 시작일 제약 조건 변경 ([2cf619d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/2cf619d557924084169eea82aa118303ae0312dd))
* 시작일 제약 조건 변경 ([f7b5178](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/f7b517893e5b5c43926097f529c0b9d4a01676ae))
* 시작일 제약 조건 변경 ([807a79a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/807a79aa6d3be480fc95fa762795c7633e0e814d))

## [1.17.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.16.0...v1.17.0) (2025-07-20)


### Features

* **goal:** 목표 상태도 20자 ([57e04d2](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/57e04d24765ed5f6d0a0a24e4b3144c13767a68d))
* **goal:** 목표 상태도 20자 ([e39f361](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e39f361ef5be1c10624ba742cfa7d816e8ee61e6)), closes [#156](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/156)

## [1.16.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.15.3...v1.16.0) (2025-07-20)


### Features

* **goal:** plan 길이 제한 변경 ([e7ac364](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e7ac364f5d4d8ad493d33cdbddc51961bb9b323d))
* **goal:** plan 길이 제한 변경 ([84f454d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/84f454dd863f79d06df55d433bc5773d7f8567ec)), closes [#156](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/156)

## [1.15.3](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.15.2...v1.15.3) (2025-07-19)


### Bug Fixes

* **retrospect:** mapper 변경 ([cacb588](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/cacb5880ab601905889a71b69c7168225ca84e77))
* **retrospect:** mapper 변경 ([7cd4871](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/7cd4871ca6c9b955e2afe5683c8a6cc1a2886120)), closes [#151](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/151)

## [1.15.2](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.15.1...v1.15.2) (2025-07-18)


### Bug Fixes

* **retrospect:** 사용되지 않는 함수 제거 ([c875a35](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c875a35c27215265cb4c68399178350b319aa92d)), closes [#146](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/146)
* **retrospect:** 쿼리 이슈 수정 ([ddfeae7](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ddfeae7109c04d8ba28797c54fd4872882e7513e)), closes [#146](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/146)
* **user:** userId 존재여부에 userToken 저장 진행 ([cf658ff](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/cf658ffd0a1297ca060fa6c4d56c087dfe017347))
* **user:** userId 존재여부에 userToken 저장 진행 ([c3f979f](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c3f979f263f947c951edd89a949b40bed12044e2)), closes [#148](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/148)

## [1.15.1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.15.0...v1.15.1) (2025-07-16)


### Bug Fixes

* **user:** logout 키 겹침 수정 ([d7f7500](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/d7f75005df327716cd9b3074cb7e070b4be427d8))

## [1.15.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.14.5...v1.15.0) (2025-07-16)


### Features

* **user:** main 병합 ([f2bd983](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/f2bd983501523624b69ecac72745354af89875d6))
* **user:** main 병합 ([00e5a68](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/00e5a68091d44c8cc606126a7b4b0b80c4431ba2))
* **user:** swagger update 추가 ([7474662](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/74746621a17e9524ca3733bd6942e8432a1824c1)), closes [#131](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/131)
* **user:** 로그아웃 기능 구현 ([a972ec0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a972ec07d77bb199fcc3f580ab91ae944b74aa82))
* **user:** 충돌 해결 ([8d81751](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/8d817515c3ee79b954c023e416310cd2c8688085))
* **user:** 탈퇴 기능 구현 ([10808a0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/10808a00c1426187213fd76fdf8d31906a51191a)), closes [#130](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/130)
* **user:** 프로필 업데이트 구현 ([822be6a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/822be6a41df274cab90a4bce7722b533596628bd)), closes [#131](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/131)


### Bug Fixes

* Contribution 조회 기능 수정 ([c4f0187](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c4f018707a6aa90186485af54ca271642e7fa99e))
* Controller Test 양식 변경 ([662bb94](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/662bb94565006eac422167e48b9225ef0dc4c42f))
* Controller Test 양식 변경 ([f3fa960](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/f3fa960de0f1aaefca0a5d074e80833d62af1815))
* Test 코드 버그 수정 ([28f39d7](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/28f39d7613175cc8f60fe14b2f4f9ee1b0f7f10a))
* toDoId 조건에 따른 함수 분리 병합 처리 ([4785572](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/4785572fc477c62efaf67fd404776b589257d719))
* **user:** flag 정보에 맞게 deletedAt 적용 ([241d93f](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/241d93f050bd0d8b4127bf55150268083ea25070)), closes [#130](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/130)
* **user:** flag 정보에 맞게 deletedAt 적용 ([132c003](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/132c003b89c0812bd37f219d1535c96f604b6f30)), closes [#130](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/130)
* **user:** string -&gt; enum ([b36d44b](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/b36d44b5bae95af830a9faf09afbe9461d51c044)), closes [#131](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/131)
* **user:** test mock 적용 ([7a92834](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/7a928344083b5adcc2128c40395c30d0fa33fd47)), closes [#130](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/130)
* **user:** 메세지 공용 이름 수정 ([8ebae35](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/8ebae35c713b18d38585e7ff3a33b06280a2af5f)), closes [#131](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/131)
* 구현체 =&gt; 인터페이스 주입으로 변경 ([8588158](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/858815860ab8b5d3e946df02b2370eaaaf9fa7ca))
* 업데이트 repsonse 변경 ([5dfc2cb](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/5dfc2cb75713264ccc30f84fcf2c55025e8fbca6))
* 업데이트 repsonse 변경 ([6046074](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/6046074a5af17005a5633d9aa1706632fb272462))
* 이중 체크 해결 ([1719960](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/1719960faa8fdbd85859d5a25766596ad99d6c19))
* 인터페이스, 구현체 네이밍 룰 획일화 ([1992078](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/19920780491e608e3cdf72177009620939ffb1e2))
* 조회 조건 오류 해결 ([33be568](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/33be568ee9a22a57aec700ac5bceef3dac497849))

## [1.14.5](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.14.4...v1.14.5) (2025-07-13)


### Bug Fixes

* **msg:** 핸들링되지 않는 message error ([af23b2e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/af23b2ef63f432e2836cf0b1de0b5f73b28e5557))
* **msg:** 핸들링되지 않는 message error ([7ceec17](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/7ceec1781701d8b12b495be67d8bcab384598e81))

## [1.14.4](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.14.3...v1.14.4) (2025-07-13)


### Bug Fixes

* **version:** swagger test ([616ffcb](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/616ffcbd8151612be1b758026789a57ce18401fa))

## [1.14.3](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.14.2...v1.14.3) (2025-07-13)


### Bug Fixes

* **saying:** spec 에러 ([6048ddd](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/6048ddd398751bd3b03810ebb2de900eb422f75b))
* **saying:** spec 에러 ([0cc28ae](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/0cc28ae48d4a1a0b1fad4ccfc04bd85c88e183d5))
* **version:** swagger test ([9cfd4aa](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/9cfd4aaeee84da313b8bc35839f802adb32f1be2))
* **version:** swagger test ([3e18e34](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/3e18e345ea972c01230f2efd13952307a8257554))

## [1.14.2](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.14.1...v1.14.2) (2025-07-13)


### Bug Fixes

* **saying:** spec 에러 ([0858fca](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/0858fca7d0a86bc3759ff01e9a1e615306f0eed8))
* **saying:** spec 에러 ([e89f22c](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e89f22c332205f2a76f77a8572877fa292ad8fe5))

## [1.14.1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.14.0...v1.14.1) (2025-07-13)


### Bug Fixes

* **saying:** spec 에러 ([2c6c41f](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/2c6c41f35e49527427c7ef6d840cfecfa684d4b0))
* **saying:** spec 에러 ([c4271f9](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c4271f9ce2678e3a14f4842c2aaf5de01e6c3530))

## [1.14.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.13.0...v1.14.0) (2025-07-13)


### Features

* **saying:** v2 migration 테이블 생성 및 데이터 추가 ([095fcd2](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/095fcd2be63a861b80e0b2d10319941923c5c249))
* **saying:** 조회 api 연동 ([f0daedc](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/f0daedce5a9ebdb07d27f51c655c01a3d4e1d0f8)), closes [#116](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/116)
* **saying:** 조회 api 연동 ([25492cd](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/25492cdc21da3c44698bc0b98a8e7db43df9dbeb))


### Bug Fixes

* **saying:** 리뷰 반영 완료 ([f2d1dc8](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/f2d1dc834b0fcf60251fe034b14fa990dd97e9ab))

## [1.13.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.12.0...v1.13.0) (2025-07-11)


### Features

* Contribution QueryDSL 구현 ([e432dfa](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e432dfabfcf3798246a3d2f36dc0596e96a12947))
* Contribution 조회 기능 구현 ([3dc3d21](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/3dc3d21908ae1f67ddf1c7cffb4d93254690a3e3))
* Controller & UseCase Init ([3f26b3c](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/3f26b3ccb3367e0c6df02f424ea1bb9e62dffbb5))
* **flyway:** 테이블 마이그레이션 적용 ([14044d5](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/14044d52d4ac330e78d662d1ee23a56e268019c8))
* Get Contribution init ([3ba4e7f](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/3ba4e7fc444c42d87cff229f7ceafafcb447db1f))
* Get Contribution init ([c908b9d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c908b9d0b84dd2612071d7298da0a83f13bf5af3))
* Init Weekly Plan ([1c44c67](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/1c44c670d8c3704f58647107ec8f0a3effa70d72))
* **main:** merge main todos ([ae043c1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ae043c1ad09720032dd8377e8c461f33b407a51c))
* **refactoring:** id and userId 체크 함수 통합 ([406d2cd](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/406d2cd79d82dde12daa858ca30a1dd5356c4260))
* **resource:** 격언 mock 적용 ([ae6fb88](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ae6fb88d67a87ee08fa65c5b1b80aee93b62bbc5))
* **resource:** 격언 mock 적용 ([eedf16a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/eedf16afac4a5f833232806de4e219f7bf3cea57))
* **retrosepct:** 회고 존재 여부 조회 로직 추가 완료 ([7f1a626](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/7f1a626b7bd94feda37755a6ee316ec02a2e820d))
* **retrosepct:** 회고 존재 여부 조회 로직 추가 완료 ([8677380](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/867738024ab97b19e43f57fb9a2081fcfe734172))
* **string:** 에러 스트링 messages 로 구성 ([c929b1f](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c929b1fa31b53a9f65492829ddb675428e3b83c6))
* Test Error Log 생성 Controller 구현 ([eb3dbf0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/eb3dbf02907f49926d5a76d28b9cf7dbad7d84ba))
* Today Mission 기능 구현 ([ec50a97](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ec50a97a03915fd055ecd1019cc1b594622d0be2))
* Today Mission 기능 구현 ([69df87d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/69df87d8eab2f0a755408709a73293bc1974c31d))
* **todo:** 그로냥 표정 생성 로직 적용 ([1302a72](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/1302a72bb145f9172e93b185a17c7e6dc9030b41))
* 변경사항 저장 ([6850145](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/6850145b05ffbf8b01d0b653de02d00c630c8467))
* 주차별 ToDo List 조회 기능 생성 ([cc2d0a9](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/cc2d0a907f36f0a27c24b0cfc8fb51ab4b71a2d9))


### Bug Fixes

* 1차 pr fix ([e2c8ed6](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e2c8ed6e93fd8a23aa6409a08075b6840e322e9b))
* 1차 pr fix ([0a6ae39](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/0a6ae39f8f4a8327d4a1994a04d48c6c47829224))
* 1차 PR 수정 ([a265726](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a26572698b829d63544fb0c268ef81024c0a4061))
* 1차 댓글단 PR 수정(임시) ([70944c6](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/70944c6ef5f537d4d43a3abcf5e8459545b81227))
* 2차 PR 수정 ([2204833](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/2204833e481fcf900a7e2591ce07fa9c2fcd9f99))
* 3차 pr 수정 ([c5b6969](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c5b69694c8eae0c06d506050be269266d54bfd01))
* createGoal() sout 삭제 ([bc6ae62](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/bc6ae62197cd6b49e0cf3b810980fa0d1c4cef05))
* createGoal() 비즈니스 로직에 맞게 수정 ([fe26bd0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/fe26bd0e6f6747a694cfc500bb795d4758ae8d79))
* **error:** code 중복 수정 ([bdb8163](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/bdb8163a9c2d08a24a77b61373e30e2d59764767))
* **error:** 사용되지 않는 repo 삭제 ([5863b36](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/5863b36612829e9822f579da105ad195283013e0))
* **error:** 에러메세지 서비스 적용 ([b8848a6](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/b8848a66fd465c6951ae186cfc8558483f8fb010))
* GetContribution test 코드 이동 ([cc14b1f](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/cc14b1f652838b2403807a59056bebe8f8aea955))
* GoalFixture 수정 ([e88fd42](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e88fd42b805438c88a02f163e7d4cf7301c3c5be))
* **goal:** goal duration 날짜 범위 에러 수정 ([3a8abff](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/3a8abff1b581651fb489514b156fccc8422702c5))
* **goal:** goal duration 날짜 범위 에러 수정 ([7fd658b](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/7fd658ba440dbd98fa7d07ca9e44d5d341112c37)), closes [#93](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/93)
* **goal:** goalDuration 생성자 validation 제거 및 validator 로직 수행 ([e4f8019](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e4f8019fc913c722be7b5871052d3a184f15400b))
* **goal:** goalDuration 생성자 validation 제거 및 validator 로직 수행 ([d88f6f8](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/d88f6f8c5a9d67b8a529f09ba48335dec4383331)), closes [#103](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/103)
* GoalServiceTest 버그 수정 ([0d0aa65](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/0d0aa65d3bbb2474541171f18a9f42329f58db75))
* gradlew test 버그 수정 ([da52cf8](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/da52cf86d5d69a1f3b6a1402100c868a1d9db018))
* main pull 충돌 해결 ([24fd1b9](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/24fd1b9c064806f38097d43c951fa9318ef71d8b))
* readonly true 추가 ([7d97f73](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/7d97f738364a9403776ebea35a1f4146bd18328b))
* rename function name ([bd27c85](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/bd27c85bd751a1d486088d827a17bf5cdc1d934e))
* rename function name ([4c1c67d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/4c1c67d82818f1e9fc25f6c1c39c17c530d2de4b))
* rename response name ([588ff43](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/588ff431381c9d186a1a79940b04ec090cc2fb19))
* **resource:** skip security ([ed5f09a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ed5f09a6c0238f3b85881e5ff961f6d001c4af9f))
* service test 수정 ([2c857fa](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/2c857fa103358b126538987a595d34c612859dbf))
* ServiceTest, UseCaseTest 수정 ([4650992](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/4650992b816359575b87580587b3894a031cb7c5))
* today-mission 버그 수정 ([6658db6](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/6658db6f6682a5ca034122a1721a6606abdb8b50))
* utils function 생성 ([1771a6a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/1771a6a478a41637fff7ad3dc615f5142d01d813))
* WeeklyPlan QueryDSL 방식으로 변경 ([c41c1c9](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c41c1c940b882e0c1cc11b7e4383137e8163d191))
* 변수명 혼란 야기 부분 제거 ([1992a82](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/1992a82f4cc9491881c885365ed0033474e1b0aa))
* 오탈자 수정 ([38a60ce](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/38a60ce55f6237ea1555dfce36b4da226913dfe1))
* 오탈자 수정 ([db784f1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/db784f1e5e0417be1d44243d1f7b1f4298ac8220))

## [1.12.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.11.0...v1.12.0) (2025-07-05)


### Features

* **goal:** isDeleted ([97295e4](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/97295e404026e4929eb2758de1794d2ced754931))
* **goal:** isDeleted ([78593f5](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/78593f555ae61ae55bd9c9403c8b8e2c08b7dc9b))
* **goal:** 코드 충돌 수정 ([9d8516d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/9d8516db7a7b4cbe4cb97be24494076ae34f04c2))
* **todo:** 삭제 기능 구현 ([a8ea82f](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a8ea82fe929efb6e87be028dc9936d1959471bd7))
* **todo:** 삭제 기능 구현 ([59efb29](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/59efb2936119dbced3352af652116b25b4fca8a3)), closes [#83](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/83)

## [1.11.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.10.1...v1.11.0) (2025-07-05)


### Features

* **retrospect:** 회고 조회 기능 구현 ([0618e01](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/0618e0181c7b0b4167cd98df1ced314d305ffbec))
* **todo:** 조회 구현 ([833c430](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/833c430206301063457a9df86478f1ac46b56a84))
* **todo:** 조회 구현 ([a5e52c5](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a5e52c58b1b86284543d3d05630a0ddf30d7cded)), closes [#79](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/79)
* 회고 DDD 로직 수정 ([2200f0e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/2200f0e96bdcfc847505d165b0d6318c9070ae74))


### Bug Fixes

* **todo:** 공백 제거 ([759c7ae](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/759c7ae85b2ade5b8f8f1d05a4bc40e99b97d7ea))

## [1.10.1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.10.0...v1.10.1) (2025-07-04)


### Bug Fixes

* 3차 pr 수정 ([405adeb](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/405adebde0c10a947f2468fd11952d56a5426415))
* 3차 pr 수정 ([b3e1d79](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/b3e1d7975b996aeed2e4dc773a8fda0aaae49acc))

## [1.10.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.9.0...v1.10.0) (2025-07-04)


### Features

* Entity 단 구현 ([a9e7a3a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a9e7a3af3381a9eae5bd20ad0956c869c2a1cf9b))
* ToDo Status 변경 로직 Init ([667ed61](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/667ed61a6ba68be40851a6ca0d84ede4cb4966d2))
* ToDo 완료 상태 기능 구현 ([0d96758](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/0d96758a28261342471c8051dfb78c247509178a))
* Update 로직 구현 ([da0bb26](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/da0bb268db1adae7867279a15cb3290e7ae69d43))


### Bug Fixes

* 1차 pr 수정 완료 ([e36c676](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e36c676d99ca40ba443a898c9713fdc3d10e456d))
* 2차 pr 수정 ([10d4b6d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/10d4b6d3a61383fd441f379d6ccbeb0c00e1c044))
* checkContent 미사용 ([9cbdd39](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/9cbdd39ce4df00c49adf4c6ec2982c9c18df559e))
* conflict solved ([0719358](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/071935872fe080db5b4ce8639d390e8a749f850f))
* dto 롤백 버그 수정 ([f191e2a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/f191e2aa03a440814e11c2759c9d234b986cf97d))
* Plan 정책 변경 ([c54f7f3](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c54f7f3c373c73e5b665facb8a983ab8235118ea))
* Plan 정책 변경 ([b915a3a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/b915a3a43ea8101eed40b94632672b20131a67bc))
* pr 1차 수정 ([ce6f15e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ce6f15e3e1ebb25da306afefb76a66ad92f4d9e9))
* pr 2차 수정 ([b85f100](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/b85f100b004379f3e4339c0796e03676bcbf8252))
* pr 2차 수정 ([d91ea6c](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/d91ea6c4b2108c2c869c640638864490febd0450))
* pr 2차 수정 ([f8c8471](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/f8c847195a47c46ee1686cd46d055f9326b950ab))
* sout 삭제 ([d8ce9ad](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/d8ce9ad5270b2b435fd466d3152d26bb874294c5))
* Update 로직 구현 ([5604e35](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/5604e35b6aa7214ae9f1fc1af1beff127808ad32))
* 미사용 기능 삭제 ([2d3414a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/2d3414a08b90af60883950ea97d1a865db9d8a97))
* 변수 직렬화 문제 해결 ([a79cb2a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a79cb2a357ce8cb57915eea0a3fbda361282200f))
* 변수명 구분해서 구현 및 서비스 테스트 동시 변경 ([a7a5820](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a7a5820ad393fd9e6b2460b43b131bf0d788aa64))
* 서비스 테스트 구현 ([a09fd05](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a09fd059300cf74b85475e1e19746e8ffcbedbc6))
* 테스트용 sout 제거 ([36ff471](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/36ff471e28c96740314a7615128466a57150a7cb))

## [1.9.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.8.2...v1.9.0) (2025-07-02)


### Features

* usecase test 구현 ([c8eb7a5](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c8eb7a5f238c06285d2d179b478f8e9c93d3b22f))


### Bug Fixes

* exception 누락 추가 ([ea7424e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ea7424eea2f8736c2acd0c95dbd9d382d972bc0d))
* exception 누락 추가 ([d3254ea](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/d3254ead6a8e79698d0918b91f61c6d40be80a2e))
* pr 처리 ([b4e95c1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/b4e95c154733e8419f7c90558d66faec4a63a851))

## [1.8.2](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.8.1...v1.8.2) (2025-07-02)


### Bug Fixes

* **retrospect:** goal, retrospect 체크 로직 수정 ([dcea307](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/dcea3070951c58746d2cdbdfbfae30a228d9c1ae))
* **retrospect:** Retrospect 널 케이스 없음 수정 ([5512eb3](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/5512eb3306460da9a28cc7cf8e4cd02463f0fc0a))
* **retrospect:** 글자수 관련 로직은 controller body 체크로 변경 ([9f23c16](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/9f23c1665dd6ca1552e4cebb9fcae9b848fbb41c))

## [1.8.1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.8.0...v1.8.1) (2025-07-01)


### Bug Fixes

* 변수명 변경 ([943bcff](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/943bcff3e5606f86d31662ad6bbd7c23ef326db0))

## [1.8.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.7.0...v1.8.0) (2025-07-01)


### Features

* **swagger:** authorization 추가 ([00edd1d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/00edd1d9a33144323e85ff890245d692c14685a8)), closes [#51](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/51)
* **swagger:** static/docs/index.html ([6299068](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/6299068a1104b06eb0aad2c05d3ada6f51815e41)), closes [#51](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/51)


### Bug Fixes

* **review:** PR 요청사항 반영 ([c0e513e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c0e513ede19e72fbe093e5c656339c1e7cca8037))

## [1.7.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.6.1...v1.7.0) (2025-06-29)


### Features

* **log:** logstash 추가 ([e96dbf8](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e96dbf8a202233e9db849753ff80e79cee02fe7c))
* **log:** 사용되지 않는 주석 제거 ([60a84f4](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/60a84f4811e8018023fd0d3b0621999ef193b8cf))


### Bug Fixes

* **error:** resource 경로 없는 경우 notFound 에러처리 ([7743d41](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/7743d4121a207132cb52a7267fd542fb03304b0f))
* **error:** resource 경로 없는 경우 notFound 에러처리 ([c4ee233](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c4ee2336a635facf19ba4baba98745f7e48fcbd0))

## [1.6.1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.6.0...v1.6.1) (2025-06-29)


### Bug Fixes

* hotfix run ([e92580e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e92580e0e9c09d2a96a1d9d232dbd6dd3f4c1cd1))
* hotfix run ([6e7e7cb](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/6e7e7cb00eb1e688420e0b4803a65eb7eda884b3))

## [1.6.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.5.0...v1.6.0) (2025-06-29)


### Features

* delete에서 softDelete 변경 ([31f1d7f](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/31f1d7f3a1a70e4daf915f6d5cb3dfddb9761f85))
* delete에서 softDelete 변경 ([010f6dc](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/010f6dcb09b0335cb20c32dba9f2092c3dabe9f4))
* **Fixture:** Goal Fixture, Bulder 추가 ([4ac7beb](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/4ac7bebec29abdb23e6b38caf3ca14acc1ff0be4))
* GoalService ([b967814](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/b967814ca29a25b1d29cb018cae08af49dc959c5))
* GoalService ([75f988c](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/75f988c99f3315799c26932dd1cc5fabe18f85aa))
* **Goal:** 삭제기능 구현 ([195e8ac](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/195e8ac391b1e7686a222e9549e956a223e40980))
* **init:** 목표 삭제 기능 초기 코드 커밋 ([2afdc71](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/2afdc71b2d4177fd231c90138c92d1c15a330e96))


### Bug Fixes

* **DDD:** 도메인 역전 상황 해결 ([61cc5ff](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/61cc5ff63902a48d1d6b19ecd615c33ccc78ac53))
* **Fixture:** SUT 방식으로 변경 ([b9ecb9e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/b9ecb9ebab79a3406fc735268c6dab649a952cda))
* **Goal:** 삭제 기능 변경 ([0b01e74](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/0b01e74dbc9e6a4122eb970be9adece8e35ce538))
* localDB 변경 ([54fcbf8](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/54fcbf841c1fb310ea8826e583d21f72cbf427f0))
* pr 사항 정리 ([3b1a99c](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/3b1a99c3a158c21bb5f484f66260e73e46f27ac5))
* ResponseMapper 형태 제거 ([a927d51](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a927d51e8f816f59510482f15a167d09921c3abd))
* 가독성 개선, 변수 개선 ([f7c78ca](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/f7c78cadff54c9de6fdd233a6e35d9b0015d3037))

## [1.5.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.4.0...v1.5.0) (2025-06-25)


### Features

* **GetGoalUseCase:** Exception 변경 ([dd8003a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/dd8003a17ea372dc5f1ae3c63ec8ca799f0ea654))
* **goal:** domain layer goal 객체 추가 ([618ef11](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/618ef11119a6d4eb2ed6a59ffd32812b32a2fe7b)), closes [#26](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/26)
* **goal:** GoalEntity userId 추가 ([ea5ee65](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ea5ee65fc7641316b2c0b2340e25efc883e3f2e3))
* **Goal:** 단일 조회 기능 구현 ([bad705c](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/bad705cbcebd68979151c0fb65a796c46c4f47dc))
* **Goal:** 단일 조회 기능 구현 ([02ff6b2](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/02ff6b2582e41b3515c843a0fb942e3095f8db42))


### Bug Fixes

* **goal:** add endDate mapper ([8610c2e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/8610c2e864263f348bec81a5d906f5a4fd8d729c)), closes [#26](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/26)
* **goal:** Entity 1:N 관계 적용 ([2173715](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/2173715e959b6067aaebe57a06ca4d93c3022e3a))
* **Goal:** goal =&gt; goals ([e1e4aaf](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e1e4aaf85344125f38025761605df4a91c24c0f6))
* **goal:** setter 제거 ([02756f5](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/02756f5a4de6a75584dc54b00b4a4bc99b6b017f))
* **select 조건 변경:** select 조회 조건 변경 ([8c439c3](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/8c439c316590f4e6f842731e4cd4ca2d03b99398))
* **UseCase:** UserCase 네이밍 변경 및 return 값 변경 ([dc5b6ff](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/dc5b6ff32785d7a4e44f68b74afe1e3f0129c227))
* 미사용 exception 제거 ([67d5e7a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/67d5e7a57aad8ce1222792067760ade647ec3f37))
* 충돌 병합 ([4516255](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/45162555255672e21fe8a2e94c068def7c1a8761))

## [1.4.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.3.1...v1.4.0) (2025-06-22)


### Features

* **logic:** 동의 여부 체크 구현 ([0eb17c3](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/0eb17c3d5a87d2f751656b4ef389ffddc91b77db))
* **logic:** 동의 여부 체크 구현 ([e94c79c](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e94c79cf7fe249f88c1c33c8fa478092eb363740))

## [1.3.1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.3.0...v1.3.1) (2025-06-21)


### Bug Fixes

* **release:** openapi3 내용 수정 - 배포용 ([5813e7d](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/5813e7de77d11d3532d5ed17acb52a6d0208669e))

## [1.3.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.2.0...v1.3.0) (2025-06-21)


### Features

* **cors:** cors 허용 적용 ([b556396](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/b556396e359d27867d0e5e2fd27e87e06fe0f008))
* **cors:** cors 허용 적용 ([935d607](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/935d6079dc0f2f721365e37a45112e8fca69cdd2))

## [1.2.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.1.0...v1.2.0) (2025-06-21)


### Features

* **swagger:** api docs 구현 ([743d89a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/743d89ac50f0d634f40218d63ce86e1ff2b4c0ff))
* **swagger:** api docs 구현 ([7075b2e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/7075b2ec2d7cab4970e836c8e798b7f408e3238a)), closes [#16](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/16)


### Bug Fixes

* ci error ([8bbb342](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/8bbb34235525be5b9e9ff66f50de743dc1a9774d))
* ci error ([ebad0da](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ebad0dafa06b1323f51a45be7a87a16622dafe64))

## [1.1.0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.0.7...v1.1.0) (2025-06-20)


### Features

* **config:** h2 db 연결 ([f123d46](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/f123d46b41c00643c61a53916117be68abc0cb1b))
* **domain:** CareerYear(직무연차) vo 개발 ([ff7f0fe](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ff7f0fe45bcb5095204af6d23a18969df35bf416))
* **domain:** Email vo 개발 ([5549ab2](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/5549ab29927a04fb79bc8866c126bb075399cc6c))
* **domain:** 로그인관련 도메인 로직 구현 ([34515e6](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/34515e6635c0c54fc13105554c2c8783187370fe))
* **domain:** 직무 리스트 조회 개발 ([0ba3696](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/0ba36961c3d69a41549df784e79a5ea09dfd83b2))
* **jjwt:** 토큰 생성 구현 ([748ef2a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/748ef2a7ab9c505d10dc0e263ed54941e0333b4e))
* **lib:** using to jnanoid ([3014d03](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/3014d0300920a0a408eb17591a85bbb7a169569a))
* **login:** JWT Token 발급 및 로그인 기능 구현 ([0d4dfa4](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/0d4dfa484d6e4091c21cf8227ec890815ea124c0))
* **reissue:** 토큰 만료시 토큰 재발행 로직 reissue 구현 ([a9078f8](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a9078f8b1c1be1c1f62dd213c5cc6ce27c9e3d3c))
* **Resource:** JobRole 조회 로직 구현 ([44d6f9e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/44d6f9e5819c1a90f59ebeabb0a5aebaa621117a))
* **response:** 공통 Entity 생성 ([523169b](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/523169ba60e379b517542c50c3956eb79f50e733))
* **response:** 공통 response, exception 생성 ([f13da4a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/f13da4adea9434db12a9d5bc4af026b4bc9f0c21))
* **security:** spring security 관련 설정 수정 ([60a9469](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/60a9469faf55389f56dae56ae9129beace1b0ba6))
* **Token:** Token, Jwt 설정, exception 추가 ([3294d54](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/3294d54b3b5d21a5ed48d98761c9f107dae9d5ef))
* **User:** 내정보 조회 ([a7f7d73](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/a7f7d73f8dd60b26af307d62c6827ae20d26bb86))
* **User:** 도메인(회원)과 엔티티(회원) 생성 및 기능 구현 ([c6b17c8](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c6b17c840923ef8ce97a1ba9f6297f780e088f88))
* **User:** 도메인(회원)과 엔티티(회원) 생성 및 기능 구현 ([1d2974f](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/1d2974f6e3a950a80a1be6260859e1330e12cd04))
* **User:** 서비스 구현 ([f8fba1e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/f8fba1e3742340d9c334a7e1069c96723e533f82))
* **User:** 회원 가입 기능 구현 ([23f25b8](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/23f25b8b9739ac99696d3ca0306b884f08a994c2))
* **valid:** AuthController Valid 추가 ([4d2a34e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/4d2a34eae11bb1423f134d4d53f113817260d157))
* **valid:** request valid 메시지 커스텀 ([609125a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/609125a423866bbc5002da2220c513feea6f6b91))


### Bug Fixes

* **config:** 직무조회 api 제외 ([d1b158a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/d1b158a56544a12e6815c452ead650ed32b12dd3))
* **ddd:** ddd 방법론에 따른 User.from 생성 ([b0b99a0](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/b0b99a0dd9489ea15aa41afe3c0d12fc77f4d7b6))
* **ddd:** mapper 적용 ([199f840](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/199f840cc8368e26f3e98e3a66df0df0da396c95))
* **deploy:** 배포용 설정으로 변경 ([9ae1057](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/9ae10571464b5395c54cfbef0f45b677d3c2c3cd))
* **deploy:** 배포용 설정으로 변경 ([c2709ea](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c2709eaa86e310a3c7f82d36218f3fb313ac1f50))
* **folder:** SignUpRequest 위치 조정 ([e8835b9](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e8835b9d7d8b745d55e8ad7b66774b23ef1415dd))
* **pre-push:** 커밋시 spotless 미동작건 해결 ([16346c6](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/16346c67ebbedb23a4d36b3900fd198ae0a2e69a))
* **security:** Security 경로 허용 ([03b0f05](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/03b0f050e0cf95cdc6ca93d2beb0c9eaa686fa15))
* **valid:** permitAll() /resource/jobroles 추가 ([5289a5b](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/5289a5bd63aad9507212750f1c950e89f6af5d78))

## [1.0.7](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.0.6...v1.0.7) (2025-06-15)


### Bug Fixes

* **cd:** task-def.json 파라미터 위치 변경 ([245d35e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/245d35ecd5b83490ec12fd4ddcf2ad3fe4f02881))

## [1.0.6](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.0.5...v1.0.6) (2025-06-15)


### Bug Fixes

* **cd:** task-def.json 파라미터 위치 변경 ([38428f9](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/38428f9a4881938a08e6fe47a1a91371918c06a7))

## [1.0.5](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.0.4...v1.0.5) (2025-06-15)


### Bug Fixes

* **cd:** add taskRoleArn ([ed364a5](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ed364a59fa6d49ec56bee7aadc145378162a95b3))

## [1.0.4](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.0.3...v1.0.4) (2025-06-15)


### Bug Fixes

* **cd:** add "memory": 512 in task-def.json ([ad9d5ec](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/ad9d5ec48858da555c97976b9aac3b3b2a88eba7))

## [1.0.3](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.0.2...v1.0.3) (2025-06-15)


### Bug Fixes

* **cd:** add gradlew build ([28e3880](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/28e3880cdf1152ac825e259879935e7fa2fb9cf4))

## [1.0.2](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.0.1...v1.0.2) (2025-06-15)


### Bug Fixes

* **cd:** Dockerfile path . -&gt; ./app ([36613e3](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/36613e320582d84f4c1d5e2d7e4605844492096f))

## [1.0.1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/compare/v1.0.0...v1.0.1) (2025-06-15)


### Bug Fixes

* **cd:** slack secret 변경 ([34b02da](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/34b02da36d6dc96b00a3d25bcd421ded71d2789c))

## 1.0.0 (2025-06-15)


### Features

* **CI TEST:** CI Test 완료 ([327c5b5](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/327c5b587d407b2a41ce88688c6a56f7048d7979))
* ci/cd 환경변수 수정 ([5193064](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/519306490d5c845214debd1a3ff6346e4ec319a1))
* **인프라 기본 코드 변경:** 배포 세팅 설정 ([b3c9d99](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/b3c9d9964ec567527d17e30f5c8da3db729455ca)), closes [#1](https://github.com/DDD-Community/DDD-12-GROWIT-BE/issues/1)
* 인프라 세팅 및 기본 디렉토리 구조 설계 ([610618c](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/610618c60d4399146b6d2b0ebca5a26eda3e0abe))


### Bug Fixes

* **growit-app-task-def.json:** family, containerDefinitions name ([4c674e9](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/4c674e9d9ecfd081b6d699eab8508e53b7e30cf9))
* release-please 누락 파일 추가 ([f28ed7a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/f28ed7a94b0ef1ad3e9a4f70783762f9d00c3c7a))
* release-please 누락 파일 추가 ([f28ed7a](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/f28ed7a94b0ef1ad3e9a4f70783762f9d00c3c7a))
* release-please 누락 파일 추가 ([7e73c8f](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/7e73c8fb187f99d386da45ba20716cb13ed9090a))
* **release:** .release-please-manifest.json 추가 ([3da8c7f](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/3da8c7fcf928247f6db11aa7cf23c0b411e54bbe))
* **release:** release.yml v4 로 변경 ([1cb3eab](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/1cb3eabe1988444f549ea5ad51b2d272dbe56050))
* **slack.yml:** ENV 설정 변경 ([4f27c66](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/4f27c66880ec73389b5f97a72305ea16b0078f59))
* **spotlessApply:** spotless 코드 컨벤션 적용 ([600b552](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/600b5522c74460bc3134bb85bae51b20bfdedf9b))
* **test:** secrets 전달 ([e690e5c](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/e690e5cae0bc5ec30ba8262bb4432bda0b166568))
* **test:** secrets 전달 ([c778247](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/c778247e322993ff7c848b99f30910c138187071))
* **test:** slack key 수정 ([8ea4a61](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/8ea4a6151c479c1b658f0e7aae27641c59f0eead))
* **test:** 사용되지 않는 라이브러리 제거 ([577912e](https://github.com/DDD-Community/DDD-12-GROWIT-BE/commit/577912e825ca46104dfc855f3d5076d2019cf04f))
