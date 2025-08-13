create table if not exists app_user(
  id_app_user serial primary key,
  name_app_user varchar(30),
  surname_app_user varchar(150),
  email_app_user varchar(250),
  password_app_user varchar(50),
  admin_app_user boolean default false
);

create table if not exists position(
  id_position serial primary key,
  name_position varchar(50)
);

create table project(
  id_project serial primary key,
  code_project varchar(50),
  title_project varchar(100),
  description_project varchar(300)
);

create table if not exists inspection_type(
  id_inspection_type serial primary key,
  name_inspection_type varchar(100)
);

create table if not exists inspection_status(
  id_inspection_status serial primary key,
  name_inspection_status varchar(50)
);

create table if not exists inspection_address(
  id_inspection_address serial primary key,
  cep_inspection_address varchar(8),
  state_inspection_address varchar(50),
  neighborhood_inspection_address varchar(100),
  street_inspection_address varchar(100),
  reference_inspection_address varchar(100),
  number_inspection_address int
);

create table if not exists inspection(
  id_inspection serial primary key,
  title_inspection varchar(200),
  name_building_inspection varchar(200),
  start_date_inspection timestamp,
  conclusion_date_inspection timestamp,
  floor_plan_inspection bytea,
  id_project int,
  id_inspection_type int,
  id_inspection_status int,
  id_inspection_address int,
  foreign key (id_project) references project(id_project),
  foreign key (id_inspection_type) references inspection_type(id_inspection_type),
  foreign key (id_inspection_status) references inspection_status(id_inspection_status),
  foreign key (id_inspection_address) references inspection_address(id_inspection_address)
);

create table if not exists app_user_inspection(
  id_app_user_inspection serial primary key,
  id_inspection int,
  id_app_user int,
  id_position int,
  foreign key (id_position) references position(id_position),
  foreign key (id_inspection) references inspection(id_inspection) on delete cascade,
  foreign key (id_app_user) references app_user(id_app_user)
);

create table if not exists place(
  id_place serial primary key,
  name_place varchar(200),
  observation_place varchar(500)
);

create table if not exists place_inspection(
  id_place_inspection serial primary key,
  id_inspection int,
  id_place int,
  foreign key (id_inspection) references inspection(id_inspection) on delete cascade,
  foreign key (id_place) references place(id_place)
);

create table if not exists room(
  id_room serial primary key,
  name_room varchar(200),
  observation_room varchar(500)
);

create table if not exists room_inspection(
  id_room_inspection serial primary key,
  id_place int,
  id_room int,
  foreign key (id_room) references room(id_room),
  foreign key (id_place) references place(id_place) on delete cascade
);

create table if not exists system(
  id_system serial primary key,
  name_system varchar(50)
);

create table if not exists manifestation(
  id_manifestation serial primary key,
  name_manifestation varchar(150),
  description_manifestation varchar(500),
  id_system int,
  foreign key (id_system) references system(id_system)
);

create table if not exists pathology(
  id_pathology serial primary key,
  tower_pathology varchar(150),
  description_pathology varchar(500),
  date_pathology timestamp,
  id_app_user int,
  id_manifestation int,
  foreign key (id_app_user) references app_user(id_app_user),
  foreign key (id_manifestation) references manifestation(id_manifestation)
);

create table if not exists pathology_room(
  id_pathology_room serial primary key,
  id_pathology int,
  id_room int,
  foreign key (id_pathology) references pathology(id_pathology) on delete cascade,
  foreign key (id_room) references room(id_room) on delete cascade
);

create table if not exists photography(
  id_photography serial primary key,
  code_photography bytea
);

create table if not exists photography_pathology(
  id_photography_pathology serial primary key,
  id_pathology int,
  id_photography int,
  foreign key (id_photography) references photography(id_photography),
  foreign key (id_pathology) references pathology(id_pathology) on delete cascade
);
